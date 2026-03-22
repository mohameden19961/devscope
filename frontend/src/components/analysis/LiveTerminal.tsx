"use client";
import { useEffect, useRef } from "react";
import type { AnalysisLog, ProgressState } from "@/types";

interface LiveTerminalProps {
  logs: AnalysisLog[];
  progress: ProgressState | null;
  isLoading: boolean;
}

export default function LiveTerminal({ logs, progress, isLoading }: LiveTerminalProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [logs]);

  const pct = progress ? Math.round((progress.step / progress.total) * 100) : 0;

  return (
    <div className="rounded-2xl overflow-hidden border" style={{ background: "#0d0d12", borderColor: "#1e1e2e" }}>
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ borderColor: "#1e1e2e" }}>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#ff5f57" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#febc2e" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#28c840" }} />
        </div>
        <span className="text-xs" style={{ color: "#4a4a6a", fontFamily: "var(--font-mono)" }}>
          devscope — analyzing
        </span>
        {isLoading && (
          <div className="ml-auto flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-green-400" style={{ fontFamily: "var(--font-mono)" }}>LIVE</span>
          </div>
        )}
      </div>

      {/* Progress */}
      {progress && (
        <div className="px-4 pt-3 pb-2">
          <div className="flex justify-between mb-1.5">
            <span className="text-xs" style={{ color: "#6b6b8a", fontFamily: "var(--font-mono)" }}>{progress.label}</span>
            <span className="text-xs" style={{ color: "#4a4a6a", fontFamily: "var(--font-mono)" }}>{pct}%</span>
          </div>
          <div className="h-0.5 rounded-full overflow-hidden" style={{ background: "#1e1e2e" }}>
            <div className="h-full rounded-full progress-fill"
              style={{ width: `${pct}%`, background: "linear-gradient(90deg, var(--accent), #a78bfa)" }} />
          </div>
        </div>
      )}

      {/* Logs */}
      <div className="px-4 pb-4 h-52 overflow-y-auto" style={{ fontFamily: "var(--font-mono)" }}>
        {logs.length === 0
          ? <p className="text-xs mt-2" style={{ color: "#2e2e4a" }}>Waiting to start...</p>
          : logs.map((log, i) => (
            <div key={`${log.ts}-${i}`} className="log-entry flex gap-2 text-xs leading-relaxed mt-1">
              <span style={{ color: "#2e2e4a" }}>
                {new Date(log.ts).toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" })}
              </span>
              <span style={{ color: "#3a3a5a" }}>›</span>
              <span style={{
                color: log.message.startsWith("Error") ? "#f87171"
                  : log.message.includes("complete") || log.message.includes("✓") ? "#4ade80"
                  : log.message.startsWith("[") ? "#818cf8"
                  : "#8b8baa"
              }}>
                {log.message}
              </span>
            </div>
          ))
        }
        {isLoading && <span className="inline-block w-1.5 h-3.5 ml-1 align-middle animate-pulse" style={{ background: "#4a4a6a" }} />}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
