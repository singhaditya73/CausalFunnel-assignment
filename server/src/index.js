require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const corsMiddleware = require("./middleware/cors");
const eventsRouter = require("./routes/events");

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(corsMiddleware);
app.use(express.json({ limit: "1mb" }));

// Routes
app.use("/api/events", eventsRouter);
// Mount session/heatmap/pages routes on /api as well
app.use("/api", eventsRouter);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Start server
async function start() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

start();
