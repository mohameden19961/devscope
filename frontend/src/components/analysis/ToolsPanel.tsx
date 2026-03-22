"use client";
/**
 * ToolsPanel.tsx - NEW FEATURE
 * Shows detected frameworks, tools and technologies
 */

const TOOL_ICONS: Record<string, string> = {
  "React": "⚛️", "Next.js": "▲", "Vue.js": "💚", "Angular": "🔴",
  "Svelte": "🔶", "Flutter": "💙", "React Native": "📱",
  "Node.js": "🟢", "Django": "🐍", "FastAPI": "⚡", "Flask": "🌶️",
  "Spring": "🍃", "Laravel": "🔴", "Rails": "💎",
  "Pandas": "🐼", "Docker": "🐳", "Kubernetes": "☸️", "Terraform": "🏗️",
  "Android": "🤖", "iOS": "🍎", "Unity": "🎮", "Godot": "🎯",
};

const TOOL_COLORS: Record<string, { bg: string; color: string }> = {
  "React":        { bg: "#e8f4fd", color: "#0284c7" },
  "Next.js":      { bg: "#f0f0f0", color: "#111" },
  "Vue.js":       { bg: "#e8fdf0", color: "#16a34a" },
  "Flutter":      { bg: "#e8f0fe", color: "#1d4ed8" },
  "React Native": { bg: "#e8f4fd", color: "#0284c7" },
  "Node.js":      { bg: "#f0fdf4", color: "#15803d" },
  "Django":       { bg: "#f0fdf4", color: "#166534" },
  "FastAPI":      { bg: "#fefce8", color: "#ca8a04" },
  "Docker":       { bg: "#eff6ff", color: "#1d4ed8" },
  "Kubernetes":   { bg: "#eff6ff", color: "#1e40af" },
  "Pandas":       { bg: "#fdf4ff", color: "#7e22ce" },
  "Android":      { bg: "#f0fdf4", color: "#166534" },
  "Laravel":      { bg: "#fef2f2", color: "#dc2626" },
};

export default function ToolsPanel({ tools }: { tools: string[] }) {
  if (!tools || tools.length === 0) return null;

  return (
    <div className="card p-4">
      <h3 className="text-xs font-bold uppercase tracking-widest mb-3"
        style={{ fontFamily: "var(--font-display)", color: "var(--ink-muted)" }}>
        🛠️ Detected Tools & Frameworks
      </h3>
      <div className="flex flex-wrap gap-2">
        {tools.map((tool) => {
          const icon = TOOL_ICONS[tool] || "🔧";
          const style = TOOL_COLORS[tool] || { bg: "var(--surface-3)", color: "var(--ink-soft)" };
          return (
            <div key={tool}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold"
              style={{ background: style.bg, color: style.color }}>
              <span>{icon}</span>
              <span style={{ fontFamily: "var(--font-display)" }}>{tool}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
