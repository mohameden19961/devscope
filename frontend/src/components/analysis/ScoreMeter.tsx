"use client";
import { useEffect, useState } from "react";

const LEVELS = [
  { min: 85, label: "Expert",        color: "#16a34a", bg: "#dcfce7" },
  { min: 70, label: "Advanced",      color: "#2563eb", bg: "#dbeafe" },
  { min: 50, label: "Intermediate",  color: "#7c3aed", bg: "#ede9fe" },
  { min: 30, label: "Developing",    color: "#d97706", bg: "#fef3c7" },
  { min: 0,  label: "Beginner",      color: "#dc2626", bg: "#fee2e2" },
];

export default function ScoreMeter({ score, devType }: { score: number; devType: string }) {
  const [displayed, setDisplayed] = useState(0);
  const level = LEVELS.find((l) => score >= l.min) || LEVELS[LEVELS.length - 1];

  useEffect(() => {
    let cur = 0;
    const step = score / 60;
    const id = setInterval(() => {
      cur += step;
      if (cur >= score) { setDisplayed(score); clearInterval(id); }
      else setDisplayed(Math.floor(cur));
    }, 16);
    return () => clearInterval(id);
  }, [score]);

  const r = 52;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;

  return (
    <div className="card p-5 flex flex-col items-center text-center">
      <p className="text-xs font-semibold uppercase tracking-widest mb-4"
        style={{ color: "var(--ink-muted)", fontFamily: "var(--font-display)" }}>
        Developer Score
      </p>

      {/* SVG Meter */}
      <div className="relative">
        <svg width="136" height="136" viewBox="0 0 136 136">
          {/* Track */}
          <circle cx="68" cy="68" r={r} fill="none" stroke="var(--surface-3)" strokeWidth="9" />
          {/* Fill */}
          <circle
            cx="68" cy="68" r={r}
            fill="none"
            stroke={level.color}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            transform="rotate(-90 68 68)"
            className="score-circle"
            style={{ transition: "stroke-dashoffset 1.6s cubic-bezier(0.34,1.56,0.64,1)" }}
          />
        </svg>
        {/* Center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
            {displayed}
          </span>
          <span className="text-xs" style={{ color: "var(--ink-muted)" }}>/100</span>
        </div>
      </div>

      {/* Level badge */}
      <div className="mt-3 px-4 py-1.5 rounded-full text-xs font-bold"
        style={{ background: level.bg, color: level.color, fontFamily: "var(--font-display)" }}>
        {level.label}
      </div>

      {/* Dev type */}
      <p className="mt-2.5 text-sm font-medium" style={{ color: "var(--ink-soft)", fontFamily: "var(--font-display)" }}>
        {devType}
      </p>
    </div>
  );
}
