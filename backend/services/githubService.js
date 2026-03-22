const axios = require("axios");
const NodeCache = require("node-cache");

const cache = new NodeCache({ stdTTL: 300 });

const token = process.env.GITHUB_TOKEN && process.env.GITHUB_TOKEN.trim() !== "" 
  ? process.env.GITHUB_TOKEN.trim() 
  : null;

console.log("GitHub Token status:", token ? "✅ configured" : "⚠️  not set (public API)");

const githubApi = axios.create({
  baseURL: "https://api.github.com",
  headers: {
    Accept: "application/vnd.github+json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  },
});

async function getProfile(username) {
  const cacheKey = `profile:${username}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey);
  try {
    const { data } = await githubApi.get(`/users/${username}`);
    cache.set(cacheKey, data);
    return data;
  } catch (err) { handleGitHubError(err, username); }
}

async function getRepositories(username) {
  const cacheKey = `repos:${username}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey);
  try {
    let page = 1, allRepos = [], hasMore = true;
    while (hasMore) {
      const { data } = await githubApi.get(`/users/${username}/repos`, {
        params: { per_page: 100, page, sort: "updated", type: "owner" },
      });
      allRepos = [...allRepos, ...data];
      hasMore = data.length === 100;
      page++;
      if (allRepos.length >= 500) break;
    }
    cache.set(cacheKey, allRepos);
    return allRepos;
  } catch (err) { handleGitHubError(err, username); }
}

async function getRepoLanguages(username, repoName) {
  const cacheKey = `langs:${username}/${repoName}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey);
  try {
    const { data } = await githubApi.get(`/repos/${username}/${repoName}/languages`);
    cache.set(cacheKey, data);
    return data;
  } catch { return {}; }
}

async function getReadme(username, repoName) {
  const cacheKey = `readme:${username}/${repoName}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey);
  try {
    const { data } = await githubApi.get(`/repos/${username}/${repoName}/readme`);
    const content = Buffer.from(data.content, "base64").toString("utf-8");
    cache.set(cacheKey, content);
    return content;
  } catch { return null; }
}

async function getCommitActivity(username, repoName) {
  const cacheKey = `commits:${username}/${repoName}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey);
  try {
    const { data } = await githubApi.get(`/repos/${username}/${repoName}/stats/participation`);
    cache.set(cacheKey, data);
    return data;
  } catch { return null; }
}

function handleGitHubError(err, username) {
  if (err.response?.status === 404) throw new Error(`GitHub user "${username}" not found.`);
  if (err.response?.status === 403) throw new Error("GitHub API rate limit exceeded. Please try again later.");
  if (err.response?.status === 401) throw new Error("Invalid GitHub token. Check your .env file.");
  throw new Error(`GitHub API error: ${err.message}`);
}

module.exports = { getProfile, getRepositories, getRepoLanguages, getReadme, getCommitActivity };
