"use client";
import { useState, useEffect } from "react";
import { fetchSessionEvents } from "@/lib/api";
import EventCard from "./EventCard";

export default function SessionDetail({ sessionId }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!sessionId) return;
    setLoading(true);
    fetchSessionEvents(sessionId)
      .then(setEvents)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [sessionId]);

  if (!sessionId) {
    return (
      <div className="detail-panel">
        <div className="panel-header">
          <h3>Activity Feed</h3>
        </div>
        <div className="empty-state">
          <div className="empty-icon">🖰</div>
          <h3>Select a session</h3>
          <p>Choose a session from the list to inspect its complete visitor journey.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="detail-panel">
      <div className="panel-header">
        <h3>Activity Feed</h3>
        <span className="badge badge-accent">{events.length} events</span>
      </div>
      
      {loading ? (
        <div className="loading-container">
          <div className="spinner" />
        </div>
      ) : (
        <div className="detail-scroll">
          <div className="timeline">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
