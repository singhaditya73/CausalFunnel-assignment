/**
 * CausalFunnel Analytics Tracker
 * Embeddable script that tracks page_view and click events.
 *
 * Usage:
 *   <script src="tracker.js" data-api="http://localhost:3001/api/events"></script>
 */
(function () {
  "use strict";

  /* ── Configuration ── */
  const scriptTag = document.currentScript;
  const API_URL =
    (scriptTag && scriptTag.getAttribute("data-api")) ||
    "http://localhost:3001/api/events";
  const BATCH_INTERVAL = 800; // ms between flushes
  const SESSION_KEY = "cf_session_id";

  /* ── Session ID ── */
  function getSessionId() {
    let id = localStorage.getItem(SESSION_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(SESSION_KEY, id);
    }
    return id;
  }

  const sessionId = getSessionId();

  /* ── Event Queue ── */
  let queue = [];
  let flushTimer = null;

  function enqueue(event) {
    queue.push(event);
    if (!flushTimer) {
      flushTimer = setTimeout(flush, BATCH_INTERVAL);
    }
  }

  function flush() {
    if (queue.length === 0) return;
    const batch = queue.splice(0);
    flushTimer = null;

    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(batch),
      keepalive: true,
    }).catch(function (err) {
      console.warn("[CausalFunnel Tracker] Failed to send events:", err);
      // Re-enqueue on failure
      queue = batch.concat(queue);
    });
  }

  /* ── Track page_view ── */
  // Use origin+pathname to avoid splitting data across anchor fragments
  function getPageUrl() {
    return window.location.origin + window.location.pathname;
  }

  function trackPageView() {
    enqueue({
      session_id: sessionId,
      event_type: "page_view",
      page_url: getPageUrl(),
      timestamp: new Date().toISOString(),
      viewport_width: window.innerWidth,
      viewport_height: window.innerHeight,
    });
  }

  /* ── Track click ── */
  function trackClick(e) {
    enqueue({
      session_id: sessionId,
      event_type: "click",
      page_url: getPageUrl(),
      timestamp: new Date().toISOString(),
      click_x: e.clientX,
      click_y: e.clientY,
      viewport_width: window.innerWidth,
      viewport_height: window.innerHeight,
    });
  }

  /* ── Initialise ── */
  trackPageView();
  document.addEventListener("click", trackClick, true);

  // Flush remaining events before page unload
  window.addEventListener("beforeunload", function () {
    flush();
  });

  // Expose a status indicator for the demo page
  window.__CF_TRACKER__ = { sessionId: sessionId, active: true };

  console.log(
    "%c[CausalFunnel Tracker]%c Active — session: " + sessionId.slice(0, 8) + "…",
    "color:#06b6d4;font-weight:bold",
    "color:inherit"
  );
})();
