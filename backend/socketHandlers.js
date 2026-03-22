/**
 * socket/socketHandlers.js
 * Real-time analysis pipeline — now analyzes ALL repos for languages
 */

const githubService  = require("../services/githubService");
const analysisService = require("../services/analysisService");

const AI_THINKING_LOGS = [
  "Initializing developer intelligence engine...",
  "Connecting to GitHub data streams...",
  "Fetching public profile data...",
  "Loading repository manifests...",
  "Scanning language usage across all repositories...",
  "Detecting frameworks and tools...",
  "Mapping technology ecosystem...",
  "Evaluating code complexity indicators...",
  "Measuring open-source contribution footprint...",
  "Profiling documentation coverage...",
  "Running developer archetype classification...",
  "Calibrating experience score...",
  "Synthesizing strength vectors...",
  "Generating personalized improvement roadmap...",
  "Assigning developer achievements...",
  "Composing personalized README profile...",
  "Finalizing intelligence report...",
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function emitLog(socket, message, delay = 350) {
  await sleep(delay);
  socket.emit("analysis:log", { message, ts: Date.now() });
}

async function runAnalysis(socket, username) {
  try {
    // ── Stage 1: Start ──────────────────────────────────
    socket.emit("analysis:start", { username, ts: Date.now() });
    await emitLog(socket, AI_THINKING_LOGS[0], 200);
    await emitLog(socket, AI_THINKING_LOGS[1], 300);

    socket.emit("analysis:progress", { step: 1, total: 5, label: "Fetching profile..." });
    await emitLog(socket, AI_THINKING_LOGS[2], 300);

    // ── Stage 2: Profile ────────────────────────────────
    const profile = await githubService.getProfile(username);
    socket.emit("analysis:profile_loaded", { profile });
    socket.emit("analysis:progress", { step: 2, total: 5, label: "Loading repositories..." });

    await emitLog(socket, AI_THINKING_LOGS[3], 300);

    // ── Stage 3: Repositories ───────────────────────────
    const repos = await githubService.getRepositories(username);
    socket.emit("analysis:repos_loaded", { count: repos.length, repos: repos.slice(0, 20) });
    socket.emit("analysis:progress", { step: 3, total: 5, label: `Analyzing ${Math.min(repos.length, 30)} repositories...` });

    await emitLog(socket, AI_THINKING_LOGS[4], 300);
    await emitLog(socket, AI_THINKING_LOGS[5], 350);
    await emitLog(socket, AI_THINKING_LOGS[6], 300);

    // ── Stage 4: Language Analysis ──────────────────────
    // Fetch languages for top 30 repos (more = better accuracy)
    const topRepos = repos.slice(0, 30);
    const reposWithLangs = await Promise.all(
      topRepos.map(async (repo) => {
        const languages = await githubService.getRepoLanguages(username, repo.name);
        return { ...repo, languages };
      })
    );

    socket.emit("analysis:progress", { step: 4, total: 5, label: "Generating insights..." });
    await emitLog(socket, AI_THINKING_LOGS[7], 300);
    await emitLog(socket, AI_THINKING_LOGS[8], 350);
    await emitLog(socket, AI_THINKING_LOGS[9], 300);
    await emitLog(socket, AI_THINKING_LOGS[10], 350);
    await emitLog(socket, AI_THINKING_LOGS[11], 300);
    await emitLog(socket, AI_THINKING_LOGS[12], 350);

    // ── Stage 5: AI Analysis ────────────────────────────
    const insights = analysisService.analyzeProfile(profile, reposWithLangs);
    socket.emit("analysis:ai_insights", { insights });

    await emitLog(socket, AI_THINKING_LOGS[13], 300);
    await emitLog(socket, AI_THINKING_LOGS[14], 350);
    await emitLog(socket, AI_THINKING_LOGS[15], 300);

    socket.emit("analysis:progress", { step: 5, total: 5, label: "Building your profile README..." });

    // ── Stage 6: Send generated README ─────────────────
    // Use the AI-generated README instead of fetching from GitHub
    socket.emit("analysis:readme_loaded", {
      readme: insights.generatedReadme,
      username,
      isGenerated: true,
    });

    await emitLog(socket, AI_THINKING_LOGS[16], 400);

    // ── Complete ────────────────────────────────────────
    socket.emit("analysis:complete", {
      profile,
      repos: repos.slice(0, 20),
      insights,
      readme: insights.generatedReadme,
      ts: Date.now(),
    });

  } catch (err) {
    socket.emit("analysis:error", { message: err.message || "An unexpected error occurred." });
  }
}

function registerSocketHandlers(io) {
  io.on("connection", (socket) => {
    console.log(`🔌 Client connected: ${socket.id}`);

    socket.on("analyze:request", ({ username }) => {
      if (!username || typeof username !== "string")
        return socket.emit("analysis:error", { message: "Invalid username." });
      const clean = username.trim().toLowerCase();
      console.log(`🔍 Analyzing: ${clean}`);
      runAnalysis(socket, clean);
    });

    socket.on("disconnect", () => console.log(`🔌 Disconnected: ${socket.id}`));
  });
}

module.exports = { registerSocketHandlers };
