"use client";
import { useState, useEffect } from "react";
import { fetchPages, fetchHeatmapData } from "@/lib/api";

export default function HeatmapView() {
  const [pages, setPages] = useState([]);
  const [selectedUrl, setSelectedUrl] = useState("");
  const [clicks, setClicks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPages()
      .then((p) => {
        setPages(p);
        const savedUrl = localStorage.getItem("heatmap_selected_url");
        if (savedUrl && p.includes(savedUrl)) {
          setSelectedUrl(savedUrl);
        } else if (p.length > 0) {
          setSelectedUrl(p[0]);
        }
      })
      .catch(console.error);
  }, []);

  // Persist selected URL to localStorage
  useEffect(() => {
    if (selectedUrl) {
      localStorage.setItem("heatmap_selected_url", selectedUrl);
    }
  }, [selectedUrl]);

  useEffect(() => {
    if (!selectedUrl) return;
    setLoading(true);
    fetchHeatmapData(selectedUrl)
      .then(setClicks)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedUrl]);

  // Calculate local density of clicks to determine size and opacity
  const getPointsWithDensity = () => {
    if (clicks.length === 0) return [];

    return clicks.map((c1) => {
      // Find nearby clicks within a 40px bounding box
      const nearby = clicks.filter((c2) => {
        const dx = c1.click_x - c2.click_x;
        const dy = c1.click_y - c2.click_y;
        return Math.sqrt(dx * dx + dy * dy) < 40;
      });
      return {
        ...c1,
        density: nearby.length,
      };
    });
  };

  const renderDots = () => {
    const points = getPointsWithDensity();
    if (points.length === 0) return null;

    const maxDensity = Math.max(...points.map((p) => p.density), 1);

    return points.map((click, i) => {
      const vw = click.viewport_width || 1920;
      const vh = click.viewport_height || 1080;
      const xPct = (click.click_x / vw) * 100;
      const yPct = (click.click_y / vh) * 100;

      // Map density to size (8px to 28px) and opacity (0.2 to 0.8)
      const ratio = maxDensity > 1 ? (click.density - 1) / (maxDensity - 1) : 0;
      const size = 8 + ratio * 20;
      const opacity = 0.2 + ratio * 0.6;

      return (
        <div
          key={click._id || i}
          className="heat-dot"
          style={{
            left: `${xPct}%`,
            top: `${yPct}%`,
            width: `${size}px`,
            height: `${size}px`,
            opacity: opacity,
          }}
          title={`Density: ${click.density} clicks nearby`}
        />
      );
    });
  };

  // Calculate "Last active" from clicks
  const getLastActiveText = () => {
    if (clicks.length === 0) return "No activity";
    const timestamps = clicks.map(c => new Date(c.timestamp).getTime()).filter(t => !isNaN(t));
    if (timestamps.length === 0) return "Unknown";
    const last = Math.max(...timestamps);
    const diff = Math.floor((Date.now() - last) / 60000);
    if (diff < 1) return "Just now";
    if (diff < 60) return `${diff}m ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
    return `${Math.floor(diff / 1440)}d ago`;
  };

  return (
    <>
      <div className="page-header">
        <h2>Click Heatmap</h2>
        <p>Analyze click concentration and user engagement density</p>
        
        {selectedUrl && clicks.length > 0 && (
          <div className="header-meta-stats">
            <span>{clicks.length} click{clicks.length !== 1 ? 's' : ''}</span>
            <span className="meta-dot">•</span>
            <span>{new Set(clicks.map((c) => c.session_id)).size} session{new Set(clicks.map((c) => c.session_id)).size !== 1 ? 's' : ''}</span>
            <span className="meta-dot">•</span>
            <span>Last active {getLastActiveText()}</span>
          </div>
        )}
      </div>

      <div className="browser-frame">
        <div className="browser-header">
          <div className="browser-dots">
            <div className="browser-dot" style={{ backgroundColor: "#ef4444" }}></div>
            <div className="browser-dot" style={{ backgroundColor: "#eab308" }}></div>
            <div className="browser-dot" style={{ backgroundColor: "#22c55e" }}></div>
          </div>
          <div className="browser-address">
            <select
              value={selectedUrl}
              onChange={(e) => setSelectedUrl(e.target.value)}
              className="browser-url-select"
            >
              <option value="" disabled>
                Select a page URL…
              </option>
              {pages.map((url) => (
                <option key={url} value={url}>
                  {url}
                </option>
              ))}
            </select>
          </div>
        </div>



        <div className="heatmap-container">
          {loading ? (
            <div className="loading-container">
              <div className="spinner" />
            </div>
          ) : !selectedUrl ? (
            <div className="empty-state">
              <div className="empty-icon">⛶</div>
              <h3>Select a page</h3>
              <p>Select a URL from the dropdown to load user click coordinates.</p>
            </div>
          ) : clicks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🖰</div>
              <h3>No click data</h3>
              <p>No recorded click interactions exist for this page path.</p>
            </div>
          ) : (
            <div className="heatmap-canvas">
              {renderDots()}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
