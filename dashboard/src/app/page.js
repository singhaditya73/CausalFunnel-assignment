"use client";
import { useState, useEffect } from "react";
import { fetchSessions } from "@/lib/api";
import SessionList from "@/components/SessionList";
import SessionDetail from "@/components/SessionDetail";

export default function SessionsPage() {
  const [sessions, setSessions] = useState([]);
  const [filteredSessions, setFilteredSessions] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSessions()
      .then((data) => {
        setSessions(data);
        setFilteredSessions(data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      setFilteredSessions(sessions);
    } else {
      const filtered = sessions.filter((s) => {
        const matchesId = s._id.toLowerCase().includes(query);
        const matchesPage = s.pages?.some((p) => p.toLowerCase().includes(query));
        return matchesId || matchesPage;
      });
      setFilteredSessions(filtered);
    }
  }, [searchQuery, sessions]);

  // Compute stats
  const totalSessions = sessions.length;
  const totalEvents = sessions.reduce((s, x) => s + x.event_count, 0);
  const totalClicks = sessions.reduce((s, x) => s + (x.clicks || 0), 0);
  const totalPageViews = sessions.reduce((s, x) => s + (x.page_views || 0), 0);

  return (
    <>
      <div className="page-header">
        <h2>Sessions</h2>
        <p>Monitor user sessions and analyze real-time activities</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Sessions</div>
          <div className="stat-value">{totalSessions}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Events</div>
          <div className="stat-value">{totalEvents}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Page Views</div>
          <div className="stat-value">{totalPageViews}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Clicks</div>
          <div className="stat-value">{totalClicks}</div>
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="spinner" />
        </div>
      ) : (
        <div className="sessions-layout">
          <div className="session-list-panel">
            <div className="session-list-header">
              <div className="search-input-wrapper">
                <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input
                  type="text"
                  placeholder="Search by session ID or URL..."
                  className="search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <SessionList
              sessions={filteredSessions}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          </div>
          <SessionDetail sessionId={selectedId} />
        </div>
      )}
    </>
  );
}
