/**
 * routes/profile.js
 * GET /api/profile/:username
 */
const express = require("express");
const router = express.Router();
const githubService = require("../services/githubService");

router.get("/:username", async (req, res) => {
  try {
    const profile = await githubService.getProfile(req.params.username);
    res.json(profile);
  } catch (err) {
    const status = err.message.includes("not found") ? 404 : 500;
    res.status(status).json({ error: err.message });
  }
});

module.exports = router;
