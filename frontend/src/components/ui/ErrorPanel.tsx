"use client";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function ErrorPanel({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="card flex flex-col items-center text-center gap-4 p-10 animate-fade-in">
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
        style={{ background: "#fee2e2" }}>
        <AlertCircle size={22} style={{ color: "var(--danger)" }} />
      </div>
      <div>
        <h3 className="font-bold mb-1.5" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
          Something went wrong
        </h3>
        <p className="text-sm max-w-sm" style={{ color: "var(--ink-muted)" }}>{message}</p>
      </div>
      <button onClick={onRetry}
        className="flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold transition-all active:scale-95"
        style={{ background: "var(--ink)", color: "var(--surface)", fontFamily: "var(--font-display)" }}>
        <RefreshCw size={14} /> Try Again
      </button>
    </div>
  );
}
