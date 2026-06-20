const cors = require("cors");

const corsMiddleware = cors({
  origin: "*", // Allow all origins for development
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"],
});

module.exports = corsMiddleware;
