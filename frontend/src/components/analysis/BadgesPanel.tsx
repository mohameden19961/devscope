"use client";
import type { Badge } from "@/types";

interface BadgesPanelProps {
  badges: Badge[];
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

function Section({ title, items, icon, color }: {
  title: string; items: string[]; icon: string; color: string;
}) {
  if (!items.length) return null;
  return (
    <div className="card p-4">
      <h3 className="text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-1.5"
        style={{ fontFamily: "var(--font-display)", color: "var(--ink-muted)" }}>
        <span>{icon}</span> {title}
      </h3>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm leading-snug"
            style={{ color: "var(--ink-soft)" }}>
            <span className="mt-0.5 shrink-0 text-xs font-bold" style={{ color }}>{icon}</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function BadgesPanel({ badges, strengths, weaknesses, suggestions }: BadgesPanelProps) {
  return (
    <div className="space-y-3">
      {/* Badges */}
      <div className="card p-4">
        <h3 className="text-xs font-bold uppercase tracking-widest mb-3"
          style={{ fontFamily: "var(--font-display)", color: "var(--ink-muted)" }}>
          🏅 Achievements
        </h3>
        <div className="flex flex-wrap gap-2">
          {badges.map((b) => (
            <div key={b.label}
              className="flex items-center gap-2 px-3 py-2 rounded-xl border text-sm transition-colors"
              style={{ background: "var(--surface-2)", borderColor: "var(--border)" }}
              title={b.desc}>
              <span className="text-lg">{b.emoji}</span>
              <div>
                <div className="text-xs font-semibold leading-tight"
                  style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
                  {b.label}
                </div>
                <div className="text-[10px] leading-tight" style={{ color: "var(--ink-muted)" }}>
                  {b.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Section title="Strengths"  items={strengths}   icon="✓" color="var(--success)" />
      <Section title="To Improve" items={weaknesses}  icon="△" color="var(--warning)" />
      <Section title="Suggestions" items={suggestions} icon="→" color="var(--accent)" />
    </div>
  );
}
