const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export async function fetchSessions() {
  const res = await fetch(`${API_BASE}/sessions`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch sessions");
  return res.json();
}

export async function fetchSessionEvents(sessionId) {
  const res = await fetch(`${API_BASE}/sessions/${sessionId}/events`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch session events");
  return res.json();
}

export async function fetchHeatmapData(pageUrl) {
  const res = await fetch(
    `${API_BASE}/heatmap?url=${encodeURIComponent(pageUrl)}`,
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error("Failed to fetch heatmap data");
  return res.json();
}

export async function fetchPages() {
  const res = await fetch(`${API_BASE}/pages`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch pages");
  return res.json();
}
