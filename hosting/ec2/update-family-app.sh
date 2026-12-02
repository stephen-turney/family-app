#!/bin/bash
set -Eeuo pipefail
umask 022

APP_DIR=${APP_DIR:-/home/ec2-user/family-app}
STATE_DIR=${STATE_DIR:-/home/ec2-user/.local/state/family-app-deploy}
NODE_BIN=${NODE_BIN:-/usr/bin/node-24}
NPM_CLI=${NPM_CLI:-/usr/bin/npm-24}
HEALTH_URL=${HEALTH_URL:-http://127.0.0.1:3001/api/health}
SERVICE=family-app.service
force=false
if [[ ${1:-} == --force && $# == 1 ]]; then
  force=true
elif (( $# )); then
  echo "Usage: $0 [--force]" >&2
  exit 2
fi

log() { printf '[family-app-deploy] %s\n' "$*"; }
mkdir -p "$STATE_DIR"
exec 9>"$STATE_DIR/deploy.lock"
flock -n 9 || { log 'Another deployment is running; skipping.'; exit 0; }

stage=
cleanup() {
  local result=$?
  if [[ -n $stage ]]; then rm -rf -- "$stage"; fi
  if (( result )); then
    log 'Deployment failed; the successful revision was not advanced. See the journal for details.' >&2
  fi
}
trap cleanup EXIT

# npm lifecycle scripts use /usr/bin/env node. Pin those to the service's Node
# version without changing the machine's default Node 18 alternatives.
mkdir -p "$STATE_DIR/bin"
ln -sfn "$NODE_BIN" "$STATE_DIR/bin/node"
export PATH="$STATE_DIR/bin:/usr/local/bin:/usr/bin:/bin"
export GIT_TERMINAL_PROMPT=0
export GIT_SSH_COMMAND='ssh -o BatchMode=yes -o ConnectTimeout=15'
export npm_config_audit=false npm_config_fund=false

cd "$APP_DIR"
check_checkout() {
  [[ $(git symbolic-ref --quiet --short HEAD) == main ]] || {
    log 'Refusing to change a checkout that is not on main.' >&2; return 1;
  }
  git diff --quiet && git diff --cached --quiet || {
    log 'Refusing to overwrite tracked local changes.' >&2; return 1;
  }
}
check_checkout
timeout 90 git fetch --quiet --no-tags origin refs/heads/main:refs/remotes/origin/main
target=$(git rev-parse refs/remotes/origin/main)
current=$(git rev-parse HEAD)
deployed=$(cat "$STATE_DIR/deployed-revision" 2>/dev/null || true)
if [[ $force == false && $target == "$deployed" && $current == "$target" ]]; then
  exit 0
fi
git merge-base --is-ancestor "$current" "$target" || {
  log 'main has diverged from origin/main; refusing to reset local history.' >&2
  exit 1
}

log "Preparing $target with $($NODE_BIN --version)."
stage=$(mktemp -d "$STATE_DIR/build.XXXXXXXX")
# Prepare code and dependencies away from the running application. A failed
# download or frontend build leaves its checkout, dependencies and dist intact.
git archive "$target" | tar -x -C "$stage"
(cd "$stage/client" && "$NODE_BIN" "$NPM_CLI" ci --include=dev && "$NODE_BIN" "$NPM_CLI" run build)
(cd "$stage/server" && "$NODE_BIN" "$NPM_CLI" ci --omit=dev)
test -s "$stage/client/dist/index.html"

# Recheck after the build in case a person edited the checkout in the meantime.
check_checkout
[[ $(git rev-parse HEAD) == "$current" ]] || {
  log 'Checkout moved during preparation; retrying on the next check.' >&2
  exit 1
}
git merge --ff-only "$target"

# Publish new assets before index.html so an incomplete build is never served.
# Keep old hashed assets for tablets which still have the previous page open.
mkdir -p client/dist
tar -C "$stage/client/dist" --exclude='./index.html' -cf - . | tar -C client/dist -xf -
cp "$stage/client/dist/index.html" client/dist/.index.html.deploy
mv -f client/dist/.index.html.deploy client/dist/index.html
if [[ -d server/node_modules ]]; then
  mv server/node_modules "$stage/previous-server-node_modules"
fi
mv "$stage/server/node_modules" server/node_modules

log 'Restarting the application.'
sudo -n /usr/bin/systemctl restart "$SERVICE"
healthy=false
for (( attempt=0; attempt<30; attempt++ )); do
  if /usr/bin/systemctl is-active --quiet "$SERVICE" &&
    curl --fail --silent --show-error --max-time 3 "$HEALTH_URL" >"$stage/health.json" 2>/dev/null &&
    "$NODE_BIN" -e 'const fs = require("node:fs"); process.exit(JSON.parse(fs.readFileSync(process.argv[1], "utf8")).ok === true ? 0 : 1)' "$stage/health.json"; then
    healthy=true
    break
  fi
  sleep 1
done
[[ $healthy == true ]] || { log 'Application health check failed.' >&2; exit 1; }
curl --fail --silent --show-error --max-time 5 http://127.0.0.1:3001/ >/dev/null
printf '%s\n' "$target" >"$STATE_DIR/deployed-revision.tmp"
mv "$STATE_DIR/deployed-revision.tmp" "$STATE_DIR/deployed-revision"
log "Successfully deployed $target."
