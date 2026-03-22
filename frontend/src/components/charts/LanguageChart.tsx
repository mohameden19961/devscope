"use client";
import { getLangColor, stringToColor } from "@/lib/languageColors";
import type { LangStat } from "@/types";

export default function LanguageChart({ langStats }: { langStats: LangStat[] }) {
  const top = langStats.slice(0, 8);
  if (!top.length) return null;

  return (
    <div className="card p-4">
      <h3 className="text-xs font-bold uppercase tracking-widest mb-4"
        style={{ fontFamily: "var(--font-display)", color: "var(--ink-muted)" }}>
        Languages
      </h3>

      {/* Segmented bar */}
      <div className="flex h-2.5 rounded-full overflow-hidden gap-px mb-4">
        {top.map((s) => (
          <div key={s.lang}
            style={{ width: `${s.percent}%`, background: getLangColor(s.lang) || stringToColor(s.lang) }}
            title={`${s.lang}: ${s.percent}%`}
            className="first:rounded-l-full last:rounded-r-full transition-all duration-700" />
        ))}
      </div>

      {/* List */}
      <div className="space-y-2.5">
        {top.map((s) => {
          const color = getLangColor(s.lang) || stringToColor(s.lang);
          return (
            <div key={s.lang} className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: color }} />
              <span className="text-sm w-24 truncate" style={{ color: "var(--ink-soft)", fontFamily: "var(--font-body)" }}>
                {s.lang}
              </span>
              <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "var(--surface-3)" }}>
                <div className="h-full rounded-full"
                  style={{ width: `${s.percent}%`, background: color, opacity: 0.75, transition: "width 0.8s ease" }} />
              </div>
              <span className="text-xs w-8 text-right shrink-0" style={{ color: "var(--ink-muted)" }}>
                {s.percent}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
