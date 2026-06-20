"use client";

export default function EventCard({ event }) {
  const isClick = event.event_type === "click";
  const time = new Date(event.timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div className={`timeline-item type-${event.event_type}`}>
      <div className="timeline-marker"></div>
      <div className="timeline-content">
        <div className="timeline-meta">
          <span className="timeline-title">
            {isClick ? "Clicked position" : "Page viewed"}
          </span>
          <span className="timeline-time">{time}</span>
        </div>
        
        <div className="timeline-url">{event.page_url}</div>
        
        {isClick && event.click_x != null && (
          <div className="timeline-detail">
            Coordinates: x={event.click_x}, y={event.click_y} (Viewport: {event.viewport_width || "N/A"}x{event.viewport_height || "N/A"})
          </div>
        )}
      </div>
    </div>
  );
}
