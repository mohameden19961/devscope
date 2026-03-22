/**
 * routes/analyze.js
 * POST /api/analyze
 *
 * REST endpoint for analysis (alternative to Socket.IO).
 * Useful for testing or non-realtime consumers.
 */
const express = require("express");
const router = express.Router();
const githubService = require("../services/githubService");
const analysisService = require("../services/analysisService");

router.post("/", async (req, res) => {
  const { username } = req.body;

  if (!username) {
    return res.status(400).json({ error: "username is required" });
  }

  try {
    const [profile, repos] = await Promise.all([
      githubService.getProfile(username),
      githubService.getRepositories(username),
    ]);

    // Fetch languages for top 15 repos
    const topRepos = repos.slice(0, 15);
    const reposWithLangs = await Promise.all(
      topRepos.map(async (repo) => {
        const languages = await githubService.getRepoLanguages(username, repo.name);
        return { ...repo, languages };
      })
    );

    const insights = analysisService.analyzeProfile(profile, reposWithLangs);

    res.json({ profile, repos: repos.slice(0, 20), insights });
  } catch (err) {
    const status = err.message.includes("not found") ? 404 : 500;
    res.status(status).json({ error: err.message });
  }
});

module.exports = router;
