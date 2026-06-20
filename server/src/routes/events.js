const express = require("express");
const Event = require("../models/Event");

const router = express.Router();

/**
 * POST /api/events
 * Receive and store event(s). Accepts a single event object or an array.
 */
router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const events = Array.isArray(data) ? data : [data];

    if (events.length === 0) {
      return res.status(400).json({ error: "No events provided" });
    }

    const docs = await Event.insertMany(events, { ordered: false });
    res.status(201).json({ inserted: docs.length });
  } catch (error) {
    console.error("Error storing events:", error.message);
    res.status(500).json({ error: "Failed to store events" });
  }
});

/**
 * GET /api/sessions
 * List all sessions with event counts and last activity.
 */
router.get("/sessions", async (req, res) => {
  try {
    const sessions = await Event.aggregate([
      {
        $group: {
          _id: "$session_id",
          event_count: { $sum: 1 },
          page_views: {
            $sum: { $cond: [{ $eq: ["$event_type", "page_view"] }, 1, 0] },
          },
          clicks: {
            $sum: { $cond: [{ $eq: ["$event_type", "click"] }, 1, 0] },
          },
          last_active: { $max: "$timestamp" },
          first_active: { $min: "$timestamp" },
          pages: { $addToSet: "$page_url" },
        },
      },
      { $sort: { last_active: -1 } },
    ]);

    res.json(sessions);
  } catch (error) {
    console.error("Error fetching sessions:", error.message);
    res.status(500).json({ error: "Failed to fetch sessions" });
  }
});

/**
 * GET /api/sessions/:sessionId/events
 * Fetch all events for a specific session, ordered by timestamp.
 */
router.get("/sessions/:sessionId/events", async (req, res) => {
  try {
    const events = await Event.find({ session_id: req.params.sessionId })
      .sort({ timestamp: 1 })
      .lean();

    res.json(events);
  } catch (error) {
    console.error("Error fetching session events:", error.message);
    res.status(500).json({ error: "Failed to fetch session events" });
  }
});

/**
 * GET /api/heatmap?url=<pageUrl>
 * Fetch click data for a specific page URL (for heatmap rendering).
 */
router.get("/heatmap", async (req, res) => {
  try {
    const { url } = req.query;

    if (!url) {
      return res.status(400).json({ error: "Missing 'url' query parameter" });
    }

    const clicks = await Event.find({
      page_url: url,
      event_type: "click",
    })
      .select("click_x click_y viewport_width viewport_height timestamp session_id")
      .sort({ timestamp: -1 })
      .lean();

    res.json(clicks);
  } catch (error) {
    console.error("Error fetching heatmap data:", error.message);
    res.status(500).json({ error: "Failed to fetch heatmap data" });
  }
});

/**
 * GET /api/pages
 * Get distinct page URLs (for heatmap page selector).
 */
router.get("/pages", async (req, res) => {
  try {
    const pages = await Event.distinct("page_url");
    res.json(pages);
  } catch (error) {
    console.error("Error fetching pages:", error.message);
    res.status(500).json({ error: "Failed to fetch pages" });
  }
});

module.exports = router;
