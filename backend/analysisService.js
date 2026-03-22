/**
 * services/analysisService.js
 * Core intelligence engine — deep language + tool analysis
 */

// ─── Complete Language/Tool Taxonomy ─────────────────────────────────────────

const LANG_CATEGORIES = {
  frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "Vue", "Svelte", "Sass", "Less", "SCSS", "CoffeeScript", "Elm", "ReasonML", "Pug", "Handlebars", "EJS"],
  backend:  ["Python", "Java", "Go", "Rust", "Ruby", "PHP", "C#", "C++", "C", "Scala", "Kotlin", "Elixir", "Erlang", "Haskell", "OCaml", "F#", "Clojure", "Crystal", "Nim", "Zig", "Groovy", "Perl", "Lua"],
  mobile:   ["Dart", "Swift", "Kotlin", "Objective-C", "Java"],
  data:     ["Jupyter Notebook", "R", "MATLAB", "Julia", "Stan"],
  devops:   ["Shell", "Dockerfile", "HCL", "Makefile", "Nix", "PowerShell", "Batchfile"],
  systems:  ["C", "C++", "Rust", "Assembly", "Zig", "Nim"],
  gamedev:  ["GDScript", "HLSL", "GLSL", "ShaderLab", "Lua"],
  markup:   ["Markdown", "TeX", "Roff", "NSIS"],
};

// Tools/frameworks inferred from language + repo names/topics
const TOOL_SIGNATURES = {
  "React":        { langs: ["JavaScript", "TypeScript"], keywords: ["react", "jsx", "next", "gatsby", "cra"] },
  "Next.js":      { langs: ["JavaScript", "TypeScript"], keywords: ["next", "nextjs", "next.js"] },
  "Vue.js":       { langs: ["Vue", "JavaScript"], keywords: ["vue", "nuxt", "vuex"] },
  "Angular":      { langs: ["TypeScript"], keywords: ["angular", "ng-"] },
  "Svelte":       { langs: ["Svelte"], keywords: ["svelte", "sveltekit"] },
  "Flutter":      { langs: ["Dart"], keywords: ["flutter", "dart"] },
  "React Native": { langs: ["JavaScript", "TypeScript"], keywords: ["react-native", "expo", "rn-"] },
  "Node.js":      { langs: ["JavaScript", "TypeScript"], keywords: ["node", "express", "fastify", "koa", "nestjs"] },
  "Django":       { langs: ["Python"], keywords: ["django"] },
  "FastAPI":      { langs: ["Python"], keywords: ["fastapi", "uvicorn"] },
  "Flask":        { langs: ["Python"], keywords: ["flask"] },
  "Spring":       { langs: ["Java", "Kotlin"], keywords: ["spring", "springboot"] },
  "Laravel":      { langs: ["PHP"], keywords: ["laravel"] },
  "Rails":        { langs: ["Ruby"], keywords: ["rails", "ruby-on-rails"] },
  "Pandas":       { langs: ["Python", "Jupyter Notebook"], keywords: ["pandas", "numpy", "sklearn", "tensorflow", "pytorch", "ml", "ai"] },
  "Docker":       { langs: ["Dockerfile"], keywords: ["docker", "container", "compose"] },
  "Kubernetes":   { langs: ["HCL", "Shell"], keywords: ["k8s", "kubernetes", "helm"] },
  "Terraform":    { langs: ["HCL"], keywords: ["terraform", "aws", "azure", "gcp"] },
  "Android":      { langs: ["Java", "Kotlin"], keywords: ["android", "apk", "gradle"] },
  "iOS":          { langs: ["Swift", "Objective-C"], keywords: ["ios", "xcode", "cocoapod", "swiftui"] },
  "Unity":        { langs: ["C#", "ShaderLab"], keywords: ["unity", "game", "unity3d"] },
  "Godot":        { langs: ["GDScript"], keywords: ["godot", "gdscript"] },
};

// ─── Badge Definitions ────────────────────────────────────────────────────────

const BADGES = {
  star_collector:   { emoji: "⭐", label: "Star Collector",    desc: "100+ total stars" },
  open_source_hero: { emoji: "🦸", label: "Open Source Hero",  desc: "50+ public repos" },
  polyglot:         { emoji: "🌍", label: "Polyglot Dev",      desc: "8+ languages used" },
  code_warrior:     { emoji: "🔥", label: "Code Warrior",      desc: "Prolific and active" },
  clean_architect:  { emoji: "🧠", label: "Clean Architect",   desc: "Large well-structured projects" },
  data_scientist:   { emoji: "📊", label: "Data Wizard",       desc: "ML/Data science focus" },
  devops_ninja:     { emoji: "🐳", label: "DevOps Ninja",      desc: "Docker/Infra expertise" },
  mobile_dev:       { emoji: "📱", label: "Mobile Dev",        desc: "iOS/Android/Flutter" },
  game_dev:         { emoji: "🎮", label: "Game Developer",    desc: "Game engines & shaders" },
  rising_star:      { emoji: "🌱", label: "Rising Star",       desc: "Early in the journey" },
  community:        { emoji: "🤝", label: "Community Builder", desc: "Active open-source contributor" },
  fullstack:        { emoji: "💎", label: "Full Stack Master", desc: "Frontend + Backend" },
  systems_hacker:   { emoji: "⚙️",  label: "Systems Hacker",   desc: "Low-level programming" },
};

// ─── Language Aggregation ─────────────────────────────────────────────────────

/**
 * Aggregate ALL language bytes across repos, including Jupyter Notebook
 * and all other detected languages.
 */
function aggregateLanguages(repos) {
  const totals = {};

  for (const repo of repos) {
    const langs = repo.languages || {};
    for (const [lang, bytes] of Object.entries(langs)) {
      // Skip generic/noise languages
      if (["Procfile", "EditorConfig", "Ignore List", "INI", "TOML", "YAML", "JSON", "XML"].includes(lang)) continue;
      totals[lang] = (totals[lang] || 0) + bytes;
    }
  }

  const totalBytes = Object.values(totals).reduce((a, b) => a + b, 0);
  if (totalBytes === 0) return [];

  return Object.entries(totals)
    .map(([lang, bytes]) => ({
      lang,
      bytes,
      percent: Math.round((bytes / totalBytes) * 100),
    }))
    .filter(s => s.percent >= 1) // Only show if at least 1%
    .sort((a, b) => b.bytes - a.bytes);
}

/**
 * Detect tools/frameworks from repo names, topics, and descriptions
 */
function detectTools(repos, langStats) {
  const usedLangs = new Set(langStats.map(l => l.lang));
  const allText = repos
    .flatMap(r => [r.name, r.description || "", ...(r.topics || [])])
    .join(" ")
    .toLowerCase();

  const detected = [];
  for (const [tool, sig] of Object.entries(TOOL_SIGNATURES)) {
    const langMatch = sig.langs.some(l => usedLangs.has(l));
    const keywordMatch = sig.keywords.some(k => allText.includes(k));
    if (langMatch && keywordMatch) detected.push(tool);
  }
  return detected;
}

// ─── Developer Type Classification ───────────────────────────────────────────

function determineDeveloperType(langStats, detectedTools) {
  if (langStats.length === 0) return "Explorer";

  const topLangs = langStats.slice(0, 6).map(l => l.lang);

  const counts = {
    frontend: topLangs.filter(l => LANG_CATEGORIES.frontend.includes(l)).length,
    backend:  topLangs.filter(l => LANG_CATEGORIES.backend.includes(l)).length,
    mobile:   topLangs.filter(l => LANG_CATEGORIES.mobile.includes(l)).length,
    data:     topLangs.filter(l => LANG_CATEGORIES.data.includes(l)).length,
    devops:   topLangs.filter(l => LANG_CATEGORIES.devops.includes(l)).length,
    systems:  topLangs.filter(l => LANG_CATEGORIES.systems.includes(l)).length,
    gamedev:  topLangs.filter(l => LANG_CATEGORIES.gamedev.includes(l)).length,
  };

  // Flutter/Dart = Mobile first
  if (topLangs.includes("Dart")) return "Mobile Developer (Flutter)";
  if (counts.mobile >= 2 && (topLangs.includes("Swift") || topLangs.includes("Kotlin")))
    return "Mobile Developer (Native)";
  if (counts.data >= 2 || topLangs.includes("Jupyter Notebook"))
    return "Data Scientist / ML Engineer";
  if (counts.devops >= 2) return "DevOps / Platform Engineer";
  if (counts.systems >= 2) return "Systems / Low-level Engineer";
  if (counts.gamedev >= 1) return "Game Developer";
  if (counts.frontend >= 2 && counts.backend >= 2) return "Full Stack Developer";
  if (counts.frontend > counts.backend) return "Frontend Developer";
  if (counts.backend > counts.frontend) return "Backend Developer";
  return "Full Stack Developer";
}

// ─── Score Calculation ────────────────────────────────────────────────────────

function calculateScore(profile, repos, langStats) {
  let score = 0;

  score += Math.min(20, repos.length * 0.7);

  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0);
  score += Math.min(25, Math.log10(totalStars + 1) * 10);

  const totalForks = repos.reduce((s, r) => s + r.forks_count, 0);
  score += Math.min(10, Math.log10(totalForks + 1) * 5);

  score += Math.min(15, langStats.length * 1.2);

  score += Math.min(10, Math.log10(profile.followers + 1) * 5);

  const ageYears = (Date.now() - new Date(profile.created_at)) / (1000 * 60 * 60 * 24 * 365);
  score += Math.min(10, ageYears * 2);

  if (profile.bio) score += 3;
  if (profile.blog) score += 2;

  const withDesc = repos.filter(r => r.description).length;
  score += Math.min(5, withDesc * 0.3);

  return Math.min(100, Math.round(score));
}

// ─── Strengths, Weaknesses, Suggestions ──────────────────────────────────────

function generateStrengths(profile, repos, langStats, devType, detectedTools) {
  const strengths = [];
  const topLang = langStats[0]?.lang;
  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0);

  if (topLang) strengths.push(`Strong command of ${topLang}${langStats[1] ? ` and ${langStats[1].lang}` : ""}`);
  if (detectedTools.length >= 3) strengths.push(`Uses modern frameworks: ${detectedTools.slice(0, 3).join(", ")}`);
  if (langStats.length >= 5) strengths.push(`Diverse skill set across ${langStats.length} languages`);
  if (totalStars > 50) strengths.push(`Community recognition with ${totalStars} total GitHub stars`);
  if (profile.followers > 20) strengths.push(`${profile.followers} followers — growing audience`);
  if (repos.length > 30) strengths.push("Prolific coder with an extensive public portfolio");
  const withDesc = repos.filter(r => r.description).length;
  if (repos.length > 0 && withDesc / repos.length > 0.6) strengths.push("Strong documentation habits");
  if (repos.some(r => r.size > 5000)) strengths.push("Experience with large-scale projects");
  return strengths.slice(0, 4);
}

function generateWeaknesses(profile, repos, langStats) {
  const weaknesses = [];
  const withDesc = repos.filter(r => r.description).length;
  if (repos.length > 5 && withDesc / repos.length < 0.4)
    weaknesses.push(`${repos.length - withDesc} repos lack descriptions — hard for others to discover`);
  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0);
  if (repos.length > 10 && totalStars < 5)
    weaknesses.push("Low star count — share your projects on social media");
  if (!profile.bio) weaknesses.push("No bio on profile — add a short description of yourself");
  if (!profile.blog) weaknesses.push("No personal website linked — helps recruiters find you");
  if (langStats.length < 3) weaknesses.push("Limited language variety — try exploring a new stack");
  const recentlyActive = repos.some(r => {
    const d = new Date(r.updated_at);
    const ago6m = new Date(); ago6m.setMonth(ago6m.getMonth() - 6);
    return d > ago6m;
  });
  if (!recentlyActive) weaknesses.push("No recent activity — consistent commits show momentum");
  return weaknesses.slice(0, 3);
}

function generateSuggestions(profile, repos, langStats, devType, detectedTools) {
  const suggestions = [];
  if (!profile.bio) suggestions.push("Write a bio that highlights your specialization and goals");
  if (!profile.blog) suggestions.push("Link your portfolio or LinkedIn to attract opportunities");
  const noDesc = repos.filter(r => !r.description).length;
  if (noDesc > 2) suggestions.push(`Add descriptions to ${noDesc} repos — README + description = 10x more visibility`);
  suggestions.push("Pin your 6 best repositories to your GitHub profile");
  if (devType.includes("Mobile")) suggestions.push("Publish an app to the Play Store or App Store — it's a huge resume boost");
  if (devType.includes("Data") || devType.includes("ML")) suggestions.push("Share a Kaggle notebook or Hugging Face model to showcase ML skills");
  if (!detectedTools.includes("Docker")) suggestions.push("Containerize a project with Docker — essential DevOps skill");
  suggestions.push("Write a blog post or README case study about your biggest project");
  return suggestions.slice(0, 4);
}

// ─── Badge Selection ──────────────────────────────────────────────────────────

function selectBadges(profile, repos, langStats, devType) {
  const earned = [];
  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0);
  const topLangs = langStats.map(l => l.lang);

  if (totalStars >= 100)  earned.push(BADGES.star_collector);
  if (repos.length >= 50) earned.push(BADGES.open_source_hero);
  if (langStats.length >= 8) earned.push(BADGES.polyglot);
  if (devType.includes("Full Stack")) earned.push(BADGES.fullstack);
  if (devType.includes("Data") || devType.includes("ML")) earned.push(BADGES.data_scientist);
  if (devType.includes("DevOps")) earned.push(BADGES.devops_ninja);
  if (devType.includes("Mobile")) earned.push(BADGES.mobile_dev);
  if (devType.includes("Game")) earned.push(BADGES.game_dev);
  if (devType.includes("Systems")) earned.push(BADGES.systems_hacker);
  if (topLangs.some(l => LANG_CATEGORIES.systems.includes(l))) earned.push(BADGES.systems_hacker);
  if (profile.followers > 50) earned.push(BADGES.community);
  if (repos.length < 8) earned.push(BADGES.rising_star);
  if (!earned.length) earned.push(BADGES.code_warrior);

  // Deduplicate
  const seen = new Set();
  return earned.filter(b => { if (seen.has(b.label)) return false; seen.add(b.label); return true; }).slice(0, 3);
}

// ─── README Generator ─────────────────────────────────────────────────────────

/**
 * Generate a personalized README for the developer based on their analysis
 */
function generateProfileReadme(profile, repos, langStats, insights) {
  const topLangs = langStats.slice(0, 5).map(l => l.lang);
  const topRepos = [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 3);
  const { devType, score, badges, detectedTools = [], stats } = insights;
  const name = profile.name || profile.login;
  const joinYear = new Date(profile.created_at).getFullYear();

  const greetings: Record<string, string> = {
    "Mobile Developer (Flutter)": `Building beautiful cross-platform apps with Flutter & Dart`,
    "Mobile Developer (Native)": `Crafting native mobile experiences for iOS & Android`,
    "Data Scientist / ML Engineer": `Turning data into insights with Python & ML`,
    "DevOps / Platform Engineer": `Automating and scaling infrastructure`,
    "Frontend Developer": `Creating pixel-perfect web experiences`,
    "Backend Developer": `Engineering robust server-side solutions`,
    "Full Stack Developer": `Building complete web applications end-to-end`,
    "Systems / Low-level Engineer": `Writing fast, low-level systems code`,
  };

  const tagline = greetings[devType] || `Building things on the internet`;

  const langBadges = topLangs.map(l => {
    const slug = l.toLowerCase().replace(/[^a-z0-9]/g, "").replace("jupyternotebook", "jupyter");
    const colors: Record<string, string> = {
      javascript: "F7DF1E&logoColor=black", typescript: "3178C6", python: "3776AB",
      dart: "0175C2", flutter: "02569B", php: "777BB4", java: "ED8B00&logoColor=white",
      go: "00ADD8&logoColor=white", rust: "000000", swift: "F05138", kotlin: "7F52FF",
      csharp: "239120", ruby: "CC342D", cplusplus: "F34B7D", c: "555555",
      jupyter: "F37626", r: "276DC3", shell: "4EAA25", vue: "4FC08D",
    };
    const color = colors[slug] || "555555";
    return `![${l}](https://img.shields.io/badge/${encodeURIComponent(l)}-${color}?style=flat-square&logo=${slug})`;
  }).join(" ");

  const topRepoList = topRepos.length > 0
    ? topRepos.map(r =>
        `| [${r.name}](${r.html_url}) | ${r.description || "—"} | ${r.language || "—"} | ${r.stargazers_count} ⭐ |`
      ).join("\n")
    : "| — | No public repos yet | — | — |";

  const badgeList = badges.map(b => `${b.emoji} **${b.label}** — ${b.desc}`).join("\n");
  const toolsList = detectedTools.length > 0 ? detectedTools.join(" · ") : topLangs.join(" · ");

  return `# Hi, I'm ${name} 👋

> ${tagline}

${langBadges}

## 🧑‍💻 About Me

- 🎯 **Specialty:** ${devType}
- 📅 **Coding since:** ${joinYear}
- 📦 **Public repos:** ${stats.totalRepos}
- ⭐ **Total stars earned:** ${stats.totalStars}
${profile.location ? `- 📍 **Location:** ${profile.location}` : ""}
${profile.blog ? `- 🌐 **Website:** [${profile.blog.replace(/^https?:\/\//, "")}](${profile.blog.startsWith("http") ? profile.blog : "https://" + profile.blog})` : ""}
${profile.bio ? `\n> "${profile.bio}"` : ""}

## 🛠️ Tech Stack

${toolsList}

## 🏆 Developer Profile

**Score: ${score}/100**

${badgeList}

## 📌 Featured Projects

| Project | Description | Language | Stars |
|---|---|---|---|
${topRepoList}

## 📊 Language Breakdown

${langStats.slice(0, 6).map(l => `- **${l.lang}** — ${l.percent}%`).join("\n")}

---

*Profile generated by [DevScope](http://localhost:3000) · ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long" })}*
`;
}

// ─── Main Export ──────────────────────────────────────────────────────────────

function analyzeProfile(profile, repos) {
  const langStats    = aggregateLanguages(repos);
  const detectedTools = detectTools(repos, langStats);
  const devType      = determineDeveloperType(langStats, detectedTools);
  const score        = calculateScore(profile, repos, langStats);
  const strengths    = generateStrengths(profile, repos, langStats, devType, detectedTools);
  const weaknesses   = generateWeaknesses(profile, repos, langStats);
  const suggestions  = generateSuggestions(profile, repos, langStats, devType, detectedTools);
  const badges       = selectBadges(profile, repos, langStats, devType);

  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0);
  const totalForks = repos.reduce((s, r) => s + r.forks_count, 0);
  const mostStarred = [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count)[0];
  const largest     = [...repos].sort((a, b) => b.size - a.size)[0];

  const insights = {
    devType,
    score,
    langStats,
    detectedTools,
    strengths,
    weaknesses,
    suggestions,
    badges,
    stats: {
      totalStars,
      totalForks,
      totalRepos: repos.length,
      mostStarred: mostStarred ? { name: mostStarred.full_name, stars: mostStarred.stargazers_count, url: mostStarred.html_url } : null,
      largest:     largest     ? { name: largest.full_name,     sizeKb: largest.size,                url: largest.html_url }     : null,
    },
  };

  // Generate the personalized README
  const generatedReadme = generateProfileReadme(profile, repos, langStats, insights);

  return { ...insights, generatedReadme };
}

module.exports = { analyzeProfile };
