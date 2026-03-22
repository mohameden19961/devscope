"use client";
/**
 * hooks/useAnalysis.ts
 *
 * Custom React hook that manages the entire Socket.IO analysis lifecycle.
 * Components just call this hook and get back reactive state.
 *
 * Flow:
 * 1. User calls `startAnalysis(username)`
 * 2. Hook connects to Socket.IO and emits "analyze:request"
 * 3. Backend emits events back — hook updates state accordingly
 * 4. All state is returned to the consuming component
 */

import { useState, useRef, useCallback } from "react";
import { io, Socket } from "socket.io-client";
import type {
  GitHubProfile,
  GitHubRepo,
  AnalysisInsights,
  AnalysisLog,
  ProgressState,
  AnalysisState,
} from "@/types";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:4000";

export function useAnalysis() {
  // ─── State ────────────────────────────────────────────────────────────────
  const [state, setState] = useState<AnalysisState>("idle");
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [insights, setInsights] = useState<AnalysisInsights | null>(null);
  const [readme, setReadme] = useState<string | null>(null);
  const [logs, setLogs] = useState<AnalysisLog[]>([]);
  const [progress, setProgress] = useState<ProgressState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentUsername, setCurrentUsername] = useState<string>("");

  // Keep socket ref so we can disconnect when needed
  const socketRef = useRef<Socket | null>(null);

  // ─── Helper: append a log entry ──────────────────────────────────────────
  const addLog = useCallback((message: string) => {
    setLogs((prev) => [...prev, { message, ts: Date.now() }]);
  }, []);

  // ─── Reset all state ──────────────────────────────────────────────────────
  const reset = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
    }
    setState("idle");
    setProfile(null);
    setRepos([]);
    setInsights(null);
    setReadme(null);
    setLogs([]);
    setProgress(null);
    setError(null);
    setCurrentUsername("");
  }, []);

  // ─── Main function: start analysis ────────────────────────────────────────
  const startAnalysis = useCallback(
    (username: string) => {
      // Clean up any existing socket connection
      if (socketRef.current) {
        socketRef.current.disconnect();
      }

      // Reset all previous data
      setProfile(null);
      setRepos([]);
      setInsights(null);
      setReadme(null);
      setLogs([]);
      setProgress(null);
      setError(null);
      setCurrentUsername(username);
      setState("connecting");

      // Create new Socket.IO connection
      const socket = io(BACKEND_URL, {
        transports: ["websocket", "polling"],
      });
      socketRef.current = socket;

      // ── Socket event listeners ───────────────────────────────────────────

      socket.on("connect", () => {
        setState("analyzing");
        // Tell backend to start analysis
        socket.emit("analyze:request", { username });
      });

      socket.on("connect_error", () => {
        setError("Cannot connect to the backend server. Is it running?");
        setState("error");
      });

      // Analysis lifecycle events
      socket.on("analysis:start", () => {
        addLog(`Starting analysis for @${username}...`);
      });

      socket.on("analysis:log", ({ message }: { message: string }) => {
        addLog(message);
      });

      socket.on("analysis:progress", (data: ProgressState) => {
        setProgress(data);
        addLog(`[${data.step}/${data.total}] ${data.label}`);
      });

      socket.on("analysis:profile_loaded", ({ profile }: { profile: GitHubProfile }) => {
        setProfile(profile);
        addLog(`Profile loaded: ${profile.name || profile.login}`);
      });

      socket.on(
        "analysis:repos_loaded",
        ({ repos, count }: { repos: GitHubRepo[]; count: number }) => {
          setRepos(repos);
          addLog(`${count} repositories discovered`);
        }
      );

      socket.on(
        "analysis:ai_insights",
        ({ insights }: { insights: AnalysisInsights }) => {
          setInsights(insights);
          addLog(`Intelligence report generated — score: ${insights.score}/100`);
        }
      );

      socket.on(
        "analysis:readme_loaded",
        ({ readme }: { readme: string }) => {
          setReadme(readme);
          addLog("README fetched successfully");
        }
      );

      socket.on("analysis:complete", () => {
        setState("complete");
        addLog("Analysis complete ✓");
        // Keep socket alive for now; disconnect after a short delay
        setTimeout(() => socket.disconnect(), 2000);
      });

      socket.on("analysis:error", ({ message }: { message: string }) => {
        setError(message);
        setState("error");
        addLog(`Error: ${message}`);
      });

      socket.on("disconnect", () => {
        // Only update if not already complete/error
        setState((prev) => (prev === "analyzing" ? "error" : prev));
      });
    },
    [addLog]
  );

  return {
    // State
    state,
    profile,
    repos,
    insights,
    readme,
    logs,
    progress,
    error,
    currentUsername,
    // Actions
    startAnalysis,
    reset,
    // Derived helpers
    isLoading: state === "connecting" || state === "analyzing",
    isComplete: state === "complete",
    isError: state === "error",
    isIdle: state === "idle",
  };
}
