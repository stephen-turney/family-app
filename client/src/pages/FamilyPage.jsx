import { useState, useEffect } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api, useMembers, useSettings, useReports, useApiMutation } from '../api/client.js';
import Modal from '../components/Modal.jsx';
import ReportRangePicker from '../components/ReportRangePicker.jsx';
import Avatar from '../components/Avatar.jsx';
import { fileToAvatarDataUrl } from '../lib/image.js';
import { memberColors, memberColor } from '../lib/theme.js';
import { useTheme } from '../components/ThemeProvider.jsx';

export default function FamilyPage() {
  return (
    <div className="grid" style={{ maxWidth: 775, margin: '0 auto' }}>
      <h1>Settings</h1>
      <FamilyNameCard />
      <MembersCard />
      <ReportsCard />
      <BackupRestoreCard />
      <ThemeCard />
    </div>
  );
}

function ThemeCard() {
  const { theme } = useTheme();
  const { isLoading, error } = useSettings();
  const queryClient = useQueryClient();
  const save = useMutation({
    mutationFn: (value) => api.patch('/settings', { theme: value }),
    onSuccess: (settings) => queryClient.setQueryData(['settings'], settings),
  });

  return (
    <div className="card">
      <div className="theme-controls">
        <h2 id="theme-heading">Theme</h2>
        <div className="theme-status" role="status">
          {save.isPending ? 'Saving…' : ''}
        </div>
        <div className="theme-select-wrap">
          <select
            className="theme-select"
            aria-labelledby="theme-heading"
            value={theme}
            onChange={(event) => save.mutate(event.target.value)}
            disabled={isLoading || !!error || save.isPending}
          >
            <option value="default">Default</option>
            <option value="spooky">Spooky</option>
            <option value="thanksgiving">Thanksgiving</option>
            <option value="christmas">Christmas</option>
          </select>
        </div>
      </div>
      {(error || save.isError) && (
        <p className="report-message error" role="alert">
          {error ? 'Themes could not be loaded. Reload to try again.' : 'The theme could not be saved. Please try again.'}
        </p>
      )}
    </div>
  );
}

function ReportsCard() {
  const { data: reports = [], isLoading, error } = useReports();
  const [openReport, setOpenReport] = useState(null);
  const [customOpen, setCustomOpen] = useState(false);
  const custom = useApiMutation((range) => api.post('/reports/custom', range), ['reports']);
  const generate = useApiMutation(() => api.post('/reports'), ['reports']);
  const load = useApiMutation(
    (filename) => api.get(`/reports/${encodeURIComponent(filename)}`)
  );
  const remove = useApiMutation(
    (filename) => api.del(`/reports/${encodeURIComponent(filename)}`),
    ['reports']
  );
  const recalculate = useApiMutation(
    (filename) => api.post(`/reports/${encodeURIComponent(filename)}/recalculate`),
    ['reports']
  );
  const isBusy = custom.isPending || generate.isPending || load.isPending || remove.isPending || recalculate.isPending;

  const deleteReport = (filename) => {
    if (window.confirm(`Delete ${filename}? This cannot be undone.`)) {
      remove.mutate(filename);
    }
  };

  const generateReport = () => {
    load.reset();
    recalculate.reset();
    generate.mutate(undefined, { onSuccess: setOpenReport });
  };

  const viewReport = (filename) => {
    generate.reset();
    recalculate.reset();
    load.mutate(filename, { onSuccess: setOpenReport });
  };

  const recalculateReport = (filename) => {
    generate.reset();
    load.reset();
    remove.reset();
    recalculate.mutate(filename, {
      onSuccess: ({ report }) => setOpenReport(report),
    });
  };

  return (
    <div className="card">
      <div className="row reports-header">
        <h2 style={{ margin: 0 }}>Reports</h2>
        <div className="spacer" />
        <button className="btn ghost small" disabled={isBusy} onClick={() => { custom.reset(); setCustomOpen(true); }}>Custom report</button>
        <button
          className="btn small"
          disabled={isBusy}
          onClick={generateReport}
        >
          {generate.isPending ? 'Generating…' : 'Generate report now'}
        </button>
      </div>
      {generate.isError && (
        <p className="report-message error">The report could not be generated.</p>
      )}
      {load.isError && (
        <p className="report-message error">The saved report could not be opened. Please try again.</p>
      )}
      {recalculate.isError && (
        <p className="report-message error" role="alert">
          The report could not be recalculated. Please try again.
        </p>
      )}
      {recalculate.isSuccess && (
        <p className="report-message" role="status">
          {reportTitle(recalculate.data.report)} recalculated and saved.
        </p>
      )}
      {isLoading && <span className="muted">Loading reports…</span>}
      {error && <span className="muted">Reports could not be loaded.</span>}
      {reports.length > 0 && (
        <div className="report-list">
          {reports.map((report) => (
            <div className="report-row" key={report.filename}>
              <button
                type="button"
                className="report-link"
                disabled={isBusy}
                aria-busy={load.isPending && load.variables === report.filename}
                onClick={() => viewReport(report.filename)}
              >
                <span aria-hidden="true">📄</span>
                {load.isPending && load.variables === report.filename
                  ? 'Opening report…'
                  : report.custom
                    ? reportTitle(report)
                    : report.mondayLabel
                    ? `Allowance totals · Week of ${report.mondayLabel}`
                    : report.filename.replace(/\.(?:json|txt)$/, '').replace(/[_-]/g, ' ')}
              </button>
              <div className="report-actions">
                <button
                  type="button"
                  className="btn ghost small report-action"
                  disabled={isBusy || report.readable === false}
                  aria-busy={recalculate.isPending && recalculate.variables === report.filename}
                  aria-label={`Recalculate ${reportTitle(report)}`}
                  title={report.readable === false
                    ? 'This saved report could not be read.'
                    : 'Replace this report with totals from the current checkboxes for these dates.'}
                  onClick={() => recalculateReport(report.filename)}
                >
                  {recalculate.isPending && recalculate.variables === report.filename ? 'Recalculating…' : 'Recalculate'}
                </button>
                <button
                  type="button"
                  className="btn danger small report-action"
                  disabled={isBusy}
                  onClick={() => deleteReport(report.filename)}
                  aria-label={`Delete ${report.filename}`}
                >
                  {remove.isPending && remove.variables === report.filename ? 'Deleting…' : 'Delete'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {remove.isError && (
        <p className="report-message error">The report could not be deleted.</p>
      )}
      {customOpen && <ReportRangePicker pending={custom.isPending} error={custom.isError}
        onClose={() => setCustomOpen(false)}
        onGenerate={(range) => custom.mutate(range, { onSuccess: (report) => {
          setCustomOpen(false); setOpenReport(report);
        } })} />}
      {openReport && (
        <AllowanceReportModal report={openReport} onClose={() => setOpenReport(null)} />
      )}
    </div>
  );
}

function reportTitle(report) {
  return report.custom
    ? `Allowance Totals ${report.monday} - ${report.friday}`
    : `Allowance totals · Week of ${report.mondayLabel || report.filename}`;
}

const REPORT_CATEGORIES = [
  ['spending', 'Spending', 50],
  ['savings', 'Savings', 30],
  ['giving', 'Giving', 10],
  ['taxes', 'Taxes', 10],
];

function reportMoney(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

function AllowanceReportModal({ report, onClose }) {
  return (
    <Modal title={report.custom ? reportTitle(report) : "Allowance report"} onClose={onClose} className="allowance-report-modal">
      <div className="allowance-report-heading">
        <span className="allowance-report-kicker">{report.custom ? 'Custom totals' : 'Weekly totals'}</span>
        <strong>{report.mondayLabel} – {report.fridayLabel}</strong>
      </div>

      {report.members.length === 0 ? (
        <div className="allowance-report-empty">
          No family members have a weekly allowance configured.
        </div>
      ) : report.members.map((member) => (
        <section className="allowance-member-report" key={member.id}>
          <div className="allowance-member-summary">
            <div>
              <span className="allowance-member-label">{member.name}</span>
              <span className="allowance-earned-label">Allowance earned</span>
            </div>
            <strong>{reportMoney(member.grandTotalCents)}</strong>
          </div>

          <div className="allowance-progress-copy">
            <span>{member.creditedTasks} of {report.taskTarget} tasks</span>
            <span>{member.points} points · {member.percent}%</span>
          </div>
          <div className="progress allowance-report-progress" aria-label={`${member.percent}% complete`}>
            <span style={{ width: `${Math.min(member.percent, 100)}%` }} />
          </div>

          <div className="allowance-category-grid">
            {REPORT_CATEGORIES.map(([key, label, percent]) => {
              const category = member.categories[key];
              return (
                <div className={`allowance-category ${key}`} key={key}>
                  <span>{label} <small>{percent}%</small></span>
                  <strong>{reportMoney(category.roundedCents)}</strong>
                </div>
              );
            })}
          </div>

          <div className="allowance-report-details">
            <span>Earned before category rounding</span>
            <strong>{reportMoney(member.allowanceCents)}</strong>
            <span>Additional rounding</span>
            <strong>+{reportMoney(member.additionalRoundingCents)}</strong>
            <span>Full weekly allowance</span>
            <strong>{reportMoney(member.weeklyAllowanceCents)}</strong>
          </div>
        </section>
      ))}

      <p className="allowance-report-note">
        Each completed task earns 10 points. Allowances round up to the nearest $0.10,
        then each category rounds up to the nearest $0.05.
      </p>
      <div className="allowance-report-actions">
        <button className="btn" onClick={onClose}>Done</button>
      </div>
    </Modal>
  );
}

function BackupRestoreCard() {
  const [restoreState, setRestoreState] = useState({ status: 'idle', message: '' });

  const waitForRestart = async () => {
    for (let attempt = 0; attempt < 30; attempt += 1) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      try {
        const response = await fetch('/api/health', { cache: 'no-store' });
        if (response.ok) {
          window.location.assign('/home');
          return;
        }
      } catch {
        // The expected restart window: keep polling until launchd brings it back.
      }
    }
    setRestoreState({
      status: 'error',
      message: 'The database was restored, but the server has not restarted yet.',
    });
  };

  const restoreDatabase = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!window.confirm(
      `Restore Family Hub from ${file.name}? The current database will be backed up first.`
    )) return;

    setRestoreState({ status: 'working', message: 'Validating and restoring…' });
    try {
      const response = await fetch('/api/backups/restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/vnd.sqlite3' },
        body: file,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Restore failed');
      setRestoreState({ status: 'working', message: 'Restored. Restarting Family Hub…' });
      waitForRestart();
    } catch (error) {
      setRestoreState({ status: 'error', message: error.message });
    }
  };

  return (
    <div className="card">
      <div className="row backup-actions">
        <h2 style={{ margin: 0 }}>Backup/Restore</h2>
        <div className="spacer" />
        <a className="btn ghost small" href="/api/backups/database" download>
          Download backup
        </a>
        <label className="btn small" style={{ cursor: 'pointer' }}>
          Restore database
          <input
            type="file"
            accept=".sqlite,.sqlite3,.db,application/vnd.sqlite3,application/x-sqlite3"
            hidden
            disabled={restoreState.status === 'working'}
            onChange={restoreDatabase}
          />
        </label>
      </div>
      {restoreState.message && (
        <p className={`report-message${restoreState.status === 'error' ? ' error' : ''}`}>
          {restoreState.message}
        </p>
      )}
    </div>
  );
}

function FamilyNameCard() {
  const { data: settings } = useSettings();
  const [name, setName] = useState('');
  // Sync local input when the stored value loads/changes.
  useEffect(() => setName(settings?.family_name || ''), [settings?.family_name]);

  const save = useApiMutation((body) => api.patch('/settings', body), ['settings']);

  return (
    <div className="card">
      <div className="row">
        <h2 style={{ margin: 0 }}>Family name</h2>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Smith"
          style={{ minWidth: 220 }}
        />
        <button
          className="btn"
          disabled={save.isPending}
          onClick={() => save.mutate({ family_name: name.trim() })}
        >
          {save.isPending ? 'Saving…' : 'Save'}
        </button>
      </div>
    </div>
  );
}

function MembersCard() {
  const { theme } = useTheme();
  const { data: members = [] } = useMembers();
  const [editing, setEditing] = useState(null); // member object or {} for new

  return (
    <div className="card">
      <div className="row">
        <h2 style={{ margin: 0 }}>Members</h2>
        <div className="spacer" />
        <button className="btn small" onClick={() => setEditing({})}>
          + Add member
        </button>
      </div>
      <div className="row members-list" style={{ marginTop: 18, gap: 24 }}>
        {members.length === 0 && <span className="muted">No members yet.</span>}
        {members.map((m) => (
          <button
            className="member-editor"
            key={m.id}
            onClick={() => setEditing(m)}
            title={`Edit ${m.name}`}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span
              style={{
                padding: 3,
                borderRadius: '50%',
                border: `3px solid ${memberColor(m, theme)}`,
                display: 'inline-flex',
              }}
            >
              <Avatar member={m} size={112} />
            </span>
            <span style={{ fontWeight: 600 }}>{m.name}</span>
          </button>
        ))}
      </div>
      {editing && <MemberModal member={editing} onClose={() => setEditing(null)} />}
    </div>
  );
}

function MemberModal({ member, onClose }) {
  const { theme } = useTheme();
  const colors = [...memberColors(theme), '#000000'];
  const isNew = !member.id;
  const [name, setName] = useState(member.name || '');
  const [color, setColor] = useState(member.color || colors[2]);
  const displayedColor = memberColor({ ...member, color }, theme);
  const [avatar, setAvatar] = useState(member.avatar || null);
  const [allowance, setAllowance] = useState(
    member.weekly_allowance_cents == null ? '' : (member.weekly_allowance_cents / 100).toFixed(2)
  );

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setAvatar(await fileToAvatarDataUrl(file));
    } catch (err) {
      alert(err.message);
    }
    e.target.value = ''; // allow re-selecting the same file
  };

  const save = useApiMutation(
    (body) => (isNew ? api.post('/members', body) : api.patch(`/members/${member.id}`, body)),
    ['members', 'progress']
  );
  const remove = useApiMutation(() => api.del(`/members/${member.id}`), [
    'members',
    'progress',
    'chores',
    'routines',
  ]);

  return (
    <Modal
      title={isNew ? 'Add member' : 'Edit member'}
      onClose={onClose}
      footer={
        <>
          {!isNew && (
            <button
              className="btn danger"
              onClick={() => remove.mutate(undefined, { onSuccess: onClose })}
            >
              Delete
            </button>
          )}
          <div className="spacer" />
          <button className="btn ghost" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn"
            disabled={!name.trim()}
            onClick={() => save.mutate({
              name,
              color,
              avatar,
              weekly_allowance_cents: allowance === '' ? null : Math.round(Number(allowance) * 100),
            }, { onSuccess: onClose })}
          >
            Save
          </button>
        </>
      }
    >
      <div className="field">
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} autoFocus />
      </div>
      <div className="field">
        <label>Full weekly allowance</label>
        <input
          type="number"
          min="0"
          step="0.10"
          value={allowance}
          onChange={(e) => setAllowance(e.target.value)}
          placeholder="0.00"
        />
        <p className="muted" style={{ margin: '6px 0 0', fontSize: 12 }}>
          The amount earned for 1,000 points. Leave blank to exclude this member from reports.
        </p>
      </div>
      <div className="field">
        <label>Photo</label>
        <div className="row">
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              overflow: 'hidden',
              background: 'var(--panel-2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 34,
              fontWeight: 500,
              flexShrink: 0,
            }}
          >
            {avatar ? (
              <img src={avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              Array.from(name.trim() || '?')[0].toLocaleUpperCase()
            )}
          </div>
          <label className="btn ghost small" style={{ cursor: 'pointer' }}>
            {avatar ? 'Change photo' : 'Upload photo'}
            <input type="file" accept="image/*" hidden onChange={handleFile} />
          </label>
          {avatar && (
            <button className="btn ghost small" onClick={() => setAvatar(null)}>
              Remove
            </button>
          )}
        </div>
        <p className="muted" style={{ margin: '6px 0 0', fontSize: 12 }}>
          Without a photo, the first letter of their name is shown.
        </p>
      </div>
      <div className="field">
        <label>Color</label>
        <div className="row">
          {colors.map((c) => (
            <span
              key={c}
              title={c === '#000000' ? 'Black' : c}
              onClick={() => setColor(c)}
              style={{
                width: 26,
                height: 26,
                borderRadius: '50%',
                background: c,
                boxShadow: c === '#000000' ? '0 0 0 1px var(--muted)' : 'none',
                cursor: 'pointer',
                outline: displayedColor === c ? '2px solid var(--text)' : 'none',
                outlineOffset: 2,
              }}
            />
          ))}
        </div>
      </div>
    </Modal>
  );
}
