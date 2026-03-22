"use client";
import Image from "next/image";
import { MapPin, Link2, Users, BookOpen, Calendar, ExternalLink, Building2 } from "lucide-react";
import type { GitHubProfile } from "@/types";

export default function ProfileCard({ profile }: { profile: GitHubProfile }) {
  const joinYear = new Date(profile.created_at).getFullYear();

  return (
    <div className="card p-5">
      {/* Top row */}
      <div className="flex gap-4 items-start">
        <div className="relative shrink-0">
          <Image
            src={profile.avatar_url}
            alt={profile.login}
            width={64}
            height={64}
            className="rounded-2xl"
            unoptimized
          />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-bold text-base leading-tight truncate"
            style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
            {profile.name || profile.login}
          </h2>
          <p className="text-sm mt-0.5" style={{ color: "var(--ink-muted)" }}>@{profile.login}</p>
          {profile.bio && (
            <p className="text-xs mt-1.5 leading-relaxed line-clamp-2" style={{ color: "var(--ink-soft)" }}>
              {profile.bio}
            </p>
          )}
        </div>
      </div>

      {/* Meta */}
      <div className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs" style={{ color: "var(--ink-muted)" }}>
        {profile.company && (
          <span className="flex items-center gap-1"><Building2 size={11} />{profile.company}</span>
        )}
        {profile.location && (
          <span className="flex items-center gap-1"><MapPin size={11} />{profile.location}</span>
        )}
        {profile.blog && (
          <a href={profile.blog.startsWith("http") ? profile.blog : `https://${profile.blog}`}
            target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-[var(--accent)] transition-colors">
            <Link2 size={11} />
            {profile.blog.replace(/^https?:\/\//, "").slice(0, 25)}
          </a>
        )}
        <span className="flex items-center gap-1"><Calendar size={11} />Since {joinYear}</span>
      </div>

      {/* Stats */}
      <div className="mt-4 pt-4 border-t grid grid-cols-3 gap-2 text-center"
        style={{ borderColor: "var(--border)" }}>
        {[
          { icon: <BookOpen size={11} />, label: "Repos", value: profile.public_repos },
          { icon: <Users size={11} />, label: "Followers", value: profile.followers },
          { icon: <Users size={11} />, label: "Following", value: profile.following },
        ].map((s) => (
          <div key={s.label}>
            <div className="text-base font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
              {s.value.toLocaleString()}
            </div>
            <div className="text-[10px] flex items-center justify-center gap-0.5 mt-0.5" style={{ color: "var(--ink-muted)" }}>
              {s.icon}{s.label}
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <a href={profile.html_url} target="_blank" rel="noopener noreferrer"
        className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-medium border transition-all hover:border-[var(--ink)] active:scale-[0.98]"
        style={{ borderColor: "var(--border)", color: "var(--ink-soft)", fontFamily: "var(--font-display)" }}>
        View on GitHub <ExternalLink size={13} />
      </a>
    </div>
  );
}
