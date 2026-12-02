# EC2 automatic updates

`family-app-update.timer` checks `origin/main` every minute. Its oneshot service
runs as `ec2-user` and shares a lock with the manual updater, so builds cannot
overlap. The timer is enabled at boot. Missed checks during downtime are replaced
by the next scheduled check.

The updater fetches `main`, requires a clean, fast-forwardable `main` checkout,
and prepares the frontend and production server dependencies in a temporary
directory using Node 24. Only after preparation succeeds does it fast-forward
the live checkout, publish the build, and restart `family-app.service`. It records
the successfully deployed revision after the API and frontend respond. Failed
deployments are logged and retried on subsequent checks, even if the checkout
already points at the new revision.

The app continues to use `/var/lib/family-app/data.sqlite` and
`/var/lib/family-app/reports` from its existing systemd configuration. The updater
does not delete ignored files or change the database, report or backup locations.
Old hashed frontend assets are retained for already-open clients. Preparation
failures leave the live application untouched; activation failures are retried,
without automatically reverting code or database migrations.

## Installed files

- `/home/ec2-user/.local/bin/update-family-app`: copy of `update-family-app.sh`.
- `/home/ec2-user/update-family-app.sh`: manual wrapper which calls the same
  updater with `--force`.
- `/etc/systemd/system/family-app-update.service` and `.timer`: copies of these units.
- `/home/ec2-user/.local/state/family-app-deploy/`: lock, temporary builds, Node
  shim, and `deployed-revision` marker.

`ec2-user` needs its existing repository read access and passwordless permission
to restart `family-app.service`. The service uses `/usr/bin/node-24` and
`/usr/bin/npm-24`; it does not change the system's Node alternatives. Changes to
these deployment files need to be installed explicitly; checking out a newer
commit does not replace the installed timer or updater.

## Operations

```sh
# Timer status and recent deployment logs
systemctl list-timers family-app-update.timer
sudo journalctl -u family-app-update.service -n 80 --no-pager

# Check for an update immediately
sudo systemctl start family-app-update.service

# Rebuild the current main revision even if already deployed
bash ~/update-family-app.sh

# Disable or re-enable automatic deployment
sudo systemctl disable --now family-app-update.timer
sudo systemctl enable --now family-app-update.timer
```

The existing local `update-server-git.sh` calls the manual wrapper over the
`family-hub` SSH alias. If its public SSH route is unavailable, use the instance's
existing Tailscale connection with the same SSH identity and verified host key.
