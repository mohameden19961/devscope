# 🔍 GitHub Developer Intelligence Platform

A production-grade full-stack web application that performs **real-time deep analysis** of any GitHub developer profile using **Next.js**, **Express**, and **Socket.IO**.

---

## 🗂️ Project Structure

```
github-intel/
├── backend/                    # Express + Socket.IO server
│   ├── server.js               # Entry point
│   ├── routes/
│   │   ├── profile.js          # GET /api/profile/:username
│   │   ├── repos.js            # GET /api/repos/:username
│   │   └── analyze.js          # POST /api/analyze
│   ├── services/
│   │   ├── githubService.js    # All GitHub API calls + caching
│   │   └── analysisService.js  # Intelligence engine
│   └── socket/
│       └── socketHandlers.js   # Real-time event pipeline
│
└── frontend/                   # Next.js 14 App Router
    └── src/
        ├── app/
        │   ├── layout.tsx
        │   ├── page.tsx         # Main orchestration page
        │   └── globals.css
        ├── components/
        │   ├── ui/              # SearchBar, HeroSection, Skeleton, ErrorPanel
        │   ├── profile/         # ProfileCard, RepoGrid
        │   ├── analysis/        # LiveTerminal, ScoreMeter, BadgesPanel, StatsRow
        │   ├── charts/          # LanguageChart
        │   └── readme/          # ReadmeViewer
        ├── hooks/
        │   └── useAnalysis.ts   # Socket.IO state management hook
        ├── lib/
        │   └── languageColors.ts
        └── types/
            └── index.ts         # All TypeScript interfaces
```

---

## 🚀 How to Run

### 1. Clone & Setup

```bash
git clone <your-repo>
cd github-intel
```

### 2. Backend Setup

```bash
cd backend
npm install

# Copy env file
cp .env.example .env

# (Optional but recommended) Add your GitHub token to .env
# GITHUB_TOKEN=ghp_yourtoken...
# Create one at: https://github.com/settings/tokens

npm run dev    # development (nodemon)
# or
npm start      # production
```

Backend runs on: **http://localhost:4000**

### 3. Frontend Setup

```bash
cd frontend
npm install

# Copy env file
cp .env.local.example .env.local

npm run dev
```

Frontend runs on: **http://localhost:3000**

---

## ⚡ Socket.IO Flow

```
Browser                          Backend Server
  │                                    │
  │──── socket.connect() ─────────────▶│
  │◀─── 'connect' ────────────────────│
  │                                    │
  │──── 'analyze:request' ────────────▶│
  │     { username: "torvalds" }        │
  │                                    │   ┌──────────────────────┐
  │◀─── 'analysis:start' ─────────────│   │ runAnalysis() begins │
  │◀─── 'analysis:log' ───────────────│   │ Step 1: fetch profile│
  │◀─── 'analysis:progress' ──────────│   │ Step 2: fetch repos  │
  │◀─── 'analysis:profile_loaded' ────│   │ Step 3: get langs    │
  │◀─── 'analysis:repos_loaded' ──────│   │ Step 4: run AI       │
  │◀─── 'analysis:log' (×14) ─────────│   │ Step 5: get README   │
  │◀─── 'analysis:ai_insights' ───────│   └──────────────────────┘
  │◀─── 'analysis:readme_loaded' ─────│
  │◀─── 'analysis:complete' ──────────│
  │                                    │
```

Each event updates React state in `useAnalysis.ts`, causing the UI to re-render with new data progressively.

---

## 🧠 Analysis Logic

The `analysisService.js` runs these steps:

1. **Language Aggregation** — sums bytes across all repos to find true language usage (not just primary language)
2. **Developer Type Classification** — compares frontend vs backend vs data language ratios
3. **Score Calculation (0–100)** — weighted formula:
   - Repo count (max 20 pts)
   - Total stars logarithmic (max 25 pts)
   - Language diversity (max 15 pts)
   - Followers (max 10 pts)
   - Account age (max 10 pts)
   - Bio/blog presence (5 pts)
   - Documentation quality (5 pts)
4. **Strengths** — pattern matched against profile data
5. **Weaknesses** — detects missing bio, low documentation, inactivity
6. **Suggestions** — generated from detected weaknesses
7. **Badge Selection** — awarded based on thresholds (stars, repos, languages, etc.)

---

## 🔐 GitHub Token

Without a token: **60 requests/hour** per IP  
With a token: **5,000 requests/hour**

Add to `backend/.env`:
```
GITHUB_TOKEN=ghp_yourPersonalAccessToken
```

Create one at [github.com/settings/tokens](https://github.com/settings/tokens) — only `public_repo` read scope needed.

---

## 🎁 Future Improvements

### Auth & Persistence
- Add NextAuth.js for GitHub OAuth login
- Save analysis history per user in PostgreSQL or MongoDB
- Compare two developers side-by-side

### Enhanced Intelligence
- Integrate real AI (Anthropic Claude / OpenAI) for natural language insights
- Detect commit patterns using GitHub GraphQL API
- Show contribution heatmap calendar

### Deployment
- **Frontend**: Vercel (zero config with Next.js)
- **Backend**: Render, Railway, or Fly.io
- **Database**: PlanetScale or Supabase

### SaaS Transformation
- Add tiered plans (free: 5 analyses/day, pro: unlimited)
- Export PDF reports
- Embeddable developer badges
- Organization-wide analysis

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| Backend | Node.js, Express |
| Real-time | Socket.IO (WebSocket) |
| Data | GitHub REST API v3 |
| Caching | node-cache (in-memory, 5min TTL) |
| Charts | Custom SVG + CSS |
| Markdown | react-markdown |
