"use client";
/**
 * ActivityInsights.tsx — New Feature
 * Shows activity patterns and repo highlights
 */
import type { GitHubRepo } from "@/types";
import { TrendingUp, Clock, Zap } from "lucide-react";

interface ActivityInsightsProps {
  repos: GitHubRepo[];
}

export default function ActivityInsights({ repos }: ActivityInsightsProps) {
  // Calculate activity metrics
  const now = Date.now();
  const activeRepos = repos.filter(r => (now - new Date(r.updated_at).getTime()) < 90 * 86400000);
  const recentRepos = repos.filter(r => (now - new Date(r.updated_at).getTime()) < 30 * 86400000);
  const withDesc = repos.filter(r => r.description).length;
  const docScore = repos.length > 0 ? Math.round((withDesc / repos.length) * 100) : 0;

  const topics = repos.flatMap(r => r.topics || []);
  const topicCounts: Record<string, number> = {};
  topics.forEach(t => { topicCounts[t] = (topicCounts[t] || 0) + 1; });
  const topTopics = Object.entries(topicCounts).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([t]) => t);

  const metrics = [
    {
      icon: <Zap size={14} />,
      label: "Active repos",
      value: `${activeRepos.length}`,
      sub: "updated in 90 days",
      color: "#16a34a",
      bg: "#dcfce7",
    },
    {
      icon: <Clock size={14} />,
      label: "Recent activity",
      value: `${recentRepos.length}`,
      sub: "updated this month",
      color: "#2563eb",
      bg: "#dbeafe",
    },
    {
      icon: <TrendingUp size={14} />,
      label: "Doc coverage",
      value: `${docScore}%`,
      sub: "repos with description",
      color: "#7c3aed",
      bg: "#ede9fe",
    },
  ];

  return (
    <div className="card p-5">
      <h3 className="text-xs font-bold uppercase tracking-widest mb-4"
        style={{ fontFamily: "var(--font-display)", color: "var(--ink-muted)" }}>
        📈 Activity Insights
      </h3>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {metrics.map((m) => (
          <div key={m.label} className="rounded-xl p-3 text-center"
            style={{ background: m.bg }}>
            <div className="flex justify-center mb-1" style={{ color: m.color }}>{m.icon}</div>
            <div className="text-lg font-bold" style={{ fontFamily: "var(--font-display)", color: m.color }}>
              {m.value}
            </div>
            <div className="text-[10px] leading-tight mt-0.5" style={{ color: m.color, opacity: 0.7 }}>
              {m.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Topics */}
      {topTopics.length > 0 && (
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest mb-2"
            style={{ color: "var(--ink-muted)", fontFamily: "var(--font-display)" }}>
            Top Topics
          </p>
          <div className="flex flex-wrap gap-1.5">
            {topTopics.map(t => (
              <span key={t} className="text-xs px-2.5 py-1 rounded-full border"
                style={{ background: "var(--accent-soft)", borderColor: "rgba(91,76,245,0.2)", color: "var(--accent)" }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
