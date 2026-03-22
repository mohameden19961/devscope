/**
 * server.js - Main entry point for the GitHub Intel Backend
 *
 * This file sets up:
 * - Express HTTP server
 * - Socket.IO for real-time events
 * - All API routes
 * - CORS, rate limiting, and other middleware
 */

require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

// Import routes
const profileRoutes = require("./routes/profile");
const reposRoutes = require("./routes/repos");
const analyzeRoutes = require("./routes/analyze");

// Import socket handler
const { registerSocketHandlers } = require("./socket/socketHandlers");

// ─── App Setup ──────────────────────────────────────────────────────────────
const app = express();
const httpServer = http.createServer(app); // Wrap Express with HTTP server (required for Socket.IO)

// ─── Socket.IO Setup ────────────────────────────────────────────────────────
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

// ─── Middleware ──────────────────────────────────────────────────────────────
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());

// Rate limiter: max 30 requests per minute per IP
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  message: { error: "Too many requests, please wait a minute." },
});
app.use("/api", limiter);

// ─── Attach io to request so routes can access it ───────────────────────────
app.use((req, _res, next) => {
  req.io = io;
  next();
});

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use("/api/profile", profileRoutes);
app.use("/api/repos", reposRoutes);
app.use("/api/analyze", analyzeRoutes);

// Health check
app.get("/health", (_req, res) => res.json({ status: "ok", ts: Date.now() }));

// 404 handler
app.use((_req, res) => res.status(404).json({ error: "Route not found" }));

// ─── Socket.IO Connection Handler ────────────────────────────────────────────
registerSocketHandlers(io);

// ─── Start Server ────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 4000;
httpServer.listen(PORT, () => {
  console.log(`🚀 GitHub Intel Backend running on http://localhost:${PORT}`);
  console.log(
    `🔑 GitHub Token: ${process.env.GITHUB_TOKEN ? "✅ configured" : "⚠️  not set (rate limits apply)"}`
  );
});
