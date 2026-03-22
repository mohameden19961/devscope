"use client";
/**
 * ShareCard.tsx — New Feature
 * Generates a shareable summary card with copy/share button
 */
import { useState } from "react";
import { Share2, Check, Copy } from "lucide-react";
import type { GitHubProfile, AnalysisInsights } from "@/types";

interface ShareCardProps {
  profile: GitHubProfile;
  insights: AnalysisInsights;
}

export default function ShareCard({ profile, insights }: ShareCardProps) {
  const [copied, setCopied] = useState(false);

  const text = `🔍 DevScope Analysis — @${profile.login}
━━━━━━━━━━━━━━━━━
👤 ${profile.name || profile.login}
🎯 ${insights.devType}
⭐ Score: ${insights.score}/100
🏆 Badges: ${insights.badges.map(b => b.emoji + b.label).join(", ")}
💻 Top lang: ${insights.langStats[0]?.lang || "N/A"}
📦 ${insights.stats.totalRepos} repos · ${insights.stats.totalStars} stars
━━━━━━━━━━━━━━━━━
Analyzed with DevScope`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: `DevScope — @${profile.login}`, text });
    } else {
      handleCopy();
    }
  };

  return (
    <div className="card p-5">
      <h3 className="text-xs font-bold uppercase tracking-widest mb-4"
        style={{ fontFamily: "var(--font-display)", color: "var(--ink-muted)" }}>
        📤 Share Results
      </h3>

      {/* Preview card */}
      <div className="rounded-xl p-4 mb-4 border" style={{ background: "var(--surface-2)", borderColor: "var(--border)" }}>
        <div className="flex items-center gap-3 mb-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={profile.avatar_url} alt={profile.login} className="w-10 h-10 rounded-xl" />
          <div>
            <div className="font-bold text-sm" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
              {profile.name || profile.login}
            </div>
            <div className="text-xs" style={{ color: "var(--ink-muted)" }}>@{profile.login} · {insights.devType}</div>
          </div>
          <div className="ml-auto text-right">
            <div className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--accent)" }}>
              {insights.score}
            </div>
            <div className="text-[10px]" style={{ color: "var(--ink-muted)" }}>/100</div>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {insights.badges.map(b => (
            <span key={b.label} className="text-xs px-2 py-0.5 rounded-full border"
              style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--ink-soft)" }}>
              {b.emoji} {b.label}
            </span>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-2">
        <button onClick={handleCopy}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium transition-all active:scale-95"
          style={{ borderColor: "var(--border)", color: "var(--ink-soft)", fontFamily: "var(--font-display)" }}>
          {copied ? <><Check size={14} style={{ color: "var(--success)" }} /> Copied!</> : <><Copy size={14} /> Copy</>}
        </button>
        <button onClick={handleShare}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all active:scale-95"
          style={{ background: "var(--ink)", color: "var(--surface)", fontFamily: "var(--font-display)" }}>
          <Share2 size={14} /> Share
        </button>
      </div>
    </div>
  );
}
