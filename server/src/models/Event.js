const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    session_id: {
      type: String,
      required: true,
      index: true,
    },
    event_type: {
      type: String,
      required: true,
      enum: ["page_view", "click"],
    },
    page_url: {
      type: String,
      required: true,
      index: true,
    },
    timestamp: {
      type: Date,
      required: true,
      default: Date.now,
    },
    click_x: {
      type: Number,
      default: null,
    },
    click_y: {
      type: Number,
      default: null,
    },
    viewport_width: {
      type: Number,
      default: null,
    },
    viewport_height: {
      type: Number,
      default: null,
    },
  },
  {
    timestamps: true, // adds createdAt, updatedAt
  }
);

// Compound index for heatmap queries (page_url + click events)
eventSchema.index({ page_url: 1, event_type: 1 });

module.exports = mongoose.model("Event", eventSchema);
