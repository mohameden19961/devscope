"use client";
import { Star, GitFork, BookOpen, Trophy, HardDrive } from "lucide-react";
import type { AnalysisInsights } from "@/types";

function StatCard({ icon, label, value, sub, href }: {
  icon: React.ReactNode; label: string; value: string | number; sub?: string; href?: string;
}) {
  const content = (
    <div className="card card-lift p-4">
      <div className="flex items-center gap-1.5 mb-2" style={{ color: "var(--ink-muted)" }}>
        {icon}
        <span className="text-[10px] font-bold uppercase tracking-widest"
          style={{ fontFamily: "var(--font-display)" }}>
          {label}
        </span>
      </div>
      <div className="text-xl font-bold leading-tight"
        style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
        {typeof value === "number" ? value.toLocaleString() : value}
      </div>
      {sub && (
        <div className="text-[11px] mt-0.5 truncate" style={{ color: "var(--ink-muted)" }}>{sub}</div>
      )}
    </div>
  );
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer">{content}</a>;
  return content;
}

export default function StatsRow({ stats }: { stats: AnalysisInsights["stats"] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      <StatCard icon={<Star size={12} />}     label="Stars"       value={stats.totalStars} />
      <StatCard icon={<GitFork size={12} />}  label="Forks"       value={stats.totalForks} />
      <StatCard icon={<BookOpen size={12} />} label="Repos"       value={stats.totalRepos} />
      {stats.mostStarred && (
        <StatCard icon={<Trophy size={12} />} label="Top Repo"
          value={`${stats.mostStarred.stars.toLocaleString()} ★`}
          sub={stats.mostStarred.name.split("/")[1]}
          href={stats.mostStarred.url} />
      )}
      {stats.largest && (
        <StatCard icon={<HardDrive size={12} />} label="Largest"
          value={stats.largest.sizeKb > 1024
            ? `${(stats.largest.sizeKb / 1024).toFixed(1)} MB`
            : `${stats.largest.sizeKb} KB`}
          sub={stats.largest.name.split("/")[1]}
          href={stats.largest.url} />
      )}
    </div>
  );
}
