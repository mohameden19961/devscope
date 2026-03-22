/**
 * routes/repos.js
 * GET /api/repos/:username
 */
const express = require("express");
const router = express.Router();
const githubService = require("../services/githubService");

router.get("/:username", async (req, res) => {
  try {
    const repos = await githubService.getRepositories(req.params.username);
    res.json(repos);
  } catch (err) {
    const status = err.message.includes("not found") ? 404 : 500;
    res.status(status).json({ error: err.message });
  }
});

module.exports = router;
