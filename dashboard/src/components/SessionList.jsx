"use client";

function formatDuration(start, end) {
  const diffMs = new Date(end) - new Date(start);
  const diffSec = Math.max(0, Math.floor(diffMs / 1000));
  if (diffSec < 60) return `${diffSec}s`;
  const mins = Math.floor(diffSec / 60);
  const secs = diffSec % 60;
  return `${mins}m ${secs}s`;
}

function getPathname(url) {
  try {
    const parsed = new URL(url);
    return parsed.pathname;
  } catch (e) {
    return url;
  }
}

function formatRelativeTime(dateStr) {
  const d = new Date(dateStr);
  const now = new Date();
  const diff = (now - d) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return d.toLocaleDateString();
}

export default function SessionList({ sessions, selectedId, onSelect }) {
  if (!sessions || sessions.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">∅</div>
        <h3>No sessions found</h3>
        <p>Ensure the tracking demo is generating events and database is active.</p>
      </div>
    );
  }

  return (
    <div className="session-list-scroll">
      {sessions.map((s) => {
        const duration = formatDuration(s.first_active, s.last_active);
        const relativeTime = formatRelativeTime(s.last_active);
        const displayPaths = s.pages ? s.pages.map(getPathname).join(", ") : "";

        return (
          <div
            key={s._id}
            className={`session-row ${selectedId === s._id ? "selected" : ""}`}
            onClick={() => onSelect(s._id)}
          >
            <div className="session-row-header">
              <span className="session-row-id">
                {s._id.slice(0, 8)}…{s._id.slice(-4)}
              </span>
              <span className="session-row-time">{relativeTime}</span>
            </div>
            
            <div className="session-row-meta">
              <span className="badge">{s.event_count} events</span>
              <span>·</span>
              <span>{duration}</span>
              <span>·</span>
              <span>{s.pages ? s.pages.length : 0} pgs</span>
            </div>

            {displayPaths && (
              <div className="session-row-paths" title={displayPaths}>
                {displayPaths}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
