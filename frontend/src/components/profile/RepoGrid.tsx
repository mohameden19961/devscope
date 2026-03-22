"use client";
import { Star, GitFork, ExternalLink } from "lucide-react";
import { getLangColor, stringToColor } from "@/lib/languageColors";
import type { GitHubRepo } from "@/types";

function timeAgo(d: string) {
  const days = Math.floor((Date.now() - new Date(d).getTime()) / 86400000);
  if (days < 1) return "today";
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  if (days < 365) return `${Math.floor(days / 30)}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
}

export default function RepoGrid({ repos }: { repos: GitHubRepo[] }) {
  const sorted = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
    .slice(0, 12);

  return (
    <div>
      <h3 className="text-xs font-bold uppercase tracking-widest mb-3"
        style={{ fontFamily: "var(--font-display)", color: "var(--ink-muted)" }}>
        Top Repositories
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {sorted.map((repo) => {
          const color = repo.language ? getLangColor(repo.language) || stringToColor(repo.language) : null;
          return (
            <a key={repo.id} href={repo.html_url} target="_blank" rel="noopener noreferrer"
              className="card card-lift block p-3.5 group">
              <div className="flex items-start justify-between gap-2">
                <span className="text-sm font-semibold truncate"
                  style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
                  {repo.name}
                </span>
                <ExternalLink size={11} className="shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: "var(--ink-muted)" }} />
              </div>

              {repo.description && (
                <p className="text-xs mt-1 line-clamp-1 leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                  {repo.description}
                </p>
              )}

              <div className="flex items-center gap-3 mt-2.5 text-xs" style={{ color: "var(--ink-muted)" }}>
                {repo.language && (
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ background: color || "#8b949e" }} />
                    {repo.language}
                  </span>
                )}
                {repo.stargazers_count > 0 && (
                  <span className="flex items-center gap-0.5">
                    <Star size={10} />{repo.stargazers_count.toLocaleString()}
                  </span>
                )}
                {repo.forks_count > 0 && (
                  <span className="flex items-center gap-0.5">
                    <GitFork size={10} />{repo.forks_count}
                  </span>
                )}
                <span className="ml-auto">{timeAgo(repo.updated_at)}</span>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
