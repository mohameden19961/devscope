"use client";
import { useCallback, useState } from "react";
import { useAnalysis } from "@/hooks/useAnalysis";
import SearchBar from "@/components/ui/SearchBar";
import HeroSection from "@/components/ui/HeroSection";
import LiveTerminal from "@/components/analysis/LiveTerminal";
import ProfileCard from "@/components/profile/ProfileCard";
import ScoreMeter from "@/components/analysis/ScoreMeter";
import BadgesPanel from "@/components/analysis/BadgesPanel";
import LanguageChart from "@/components/charts/LanguageChart";
import StatsRow from "@/components/analysis/StatsRow";
import RepoGrid from "@/components/profile/RepoGrid";
import ReadmeViewer from "@/components/readme/ReadmeViewer";
import ErrorPanel from "@/components/ui/ErrorPanel";
import SkeletonDashboard from "@/components/ui/Skeleton";
import ActivityInsights from "@/components/analysis/ActivityInsights";
import ToolsPanel from "@/components/analysis/ToolsPanel";
import { RotateCcw, ChevronDown, ChevronUp } from "lucide-react";

export default function HomePage() {
  const {
    state, profile, repos, insights, readme,
    logs, progress, error, currentUsername,
    startAnalysis, reset, isLoading, isComplete, isError, isIdle,
  } = useAnalysis();

  const [showLogs, setShowLogs] = useState(false);
  const handleSearch = useCallback((u: string) => { setShowLogs(false); startAnalysis(u); }, [startAnalysis]);

  return (
    <div className="min-h-screen" style={{ background: "var(--surface-2)" }}>

      {/* ── Header ─────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b"
        style={{ background: "rgba(255,255,255,0.92)", backdropFilter: "blur(14px)", borderColor: "var(--border)" }}>
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center gap-3">
          <button onClick={reset} className="flex items-center gap-2 shrink-0">
            <div className="w-7 h-7 rounded-xl flex items-center justify-center" style={{ background: "var(--ink)" }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="2.5" fill="white"/>
                <circle cx="7" cy="7" r="5.5" stroke="white" strokeWidth="1.5" fill="none"/>
              </svg>
            </div>
            <span className="font-bold text-sm" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>DevScope</span>
          </button>

          {!isIdle && (
            <>
              <div className="flex-1"><SearchBar onSearch={handleSearch} isLoading={isLoading} initialValue={currentUsername} compact /></div>
              <button onClick={reset} className="shrink-0 p-2 rounded-xl hover:bg-[var(--surface-3)]" style={{ color: "var(--ink-muted)" }}>
                <RotateCcw size={15}/>
              </button>
            </>
          )}
        </div>
      </header>

      {/* ── Main ───────────────────────────────────────── */}
      <main className="max-w-5xl mx-auto px-4 py-5 pb-10">

        {/* IDLE */}
        {isIdle && (
          <div className="space-y-5">
            <HeroSection onSearch={handleSearch}/>
            <div className="max-w-lg mx-auto">
              <SearchBar onSearch={handleSearch} isLoading={false}/>
            </div>
          </div>
        )}

        {/* LOADING */}
        {isLoading && (
          <div className="space-y-4 animate-fade-in">
            <LiveTerminal logs={logs} progress={progress} isLoading={true}/>
            {profile && <SkeletonDashboard/>}
          </div>
        )}

        {/* ERROR */}
        {isError && (
          <div className="space-y-4 animate-fade-in">
            <LiveTerminal logs={logs} progress={null} isLoading={false}/>
            <ErrorPanel message={error || "Unknown error."} onRetry={reset}/>
          </div>
        )}

        {/* COMPLETE — Mobile First Layout */}
        {isComplete && profile && insights && (
          <div className="space-y-4 animate-fade-up">

            {/* Logs toggle */}
            <button onClick={() => setShowLogs(v => !v)}
              className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-full border"
              style={{ color: "var(--ink-muted)", borderColor: "var(--border)", background: "var(--surface)" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"/>
              Analysis complete · {logs.length} events
              {showLogs ? <ChevronUp size={12}/> : <ChevronDown size={12}/>}
            </button>
            {showLogs && <div className="animate-fade-in"><LiveTerminal logs={logs} progress={progress} isLoading={false}/></div>}

            {/* ══ MOBILE: Profile first, then everything ══ */}
            {/* ══ DESKTOP: 3-column grid ══ */}

            {/* 1. Profile Card — ALWAYS FIRST on mobile */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

              {/* LEFT COL: Profile + Activity */}
              <div className="space-y-4">
                <ProfileCard profile={profile}/>
                <ActivityInsights repos={repos}/>
              </div>

              {/* RIGHT COLS on mobile become 2nd/3rd */}
              <div className="space-y-4">
                <ScoreMeter score={insights.score} devType={insights.devType}/>
                <LanguageChart langStats={insights.langStats}/>
              </div>

              <div className="card p-4">
                <RepoGrid repos={repos}/>
              </div>
            </div>

            {/* 2. Stats — below profile on mobile */}
            <StatsRow stats={insights.stats}/>

            {/* 3. Tools */}
            {insights.detectedTools?.length > 0 && <ToolsPanel tools={insights.detectedTools}/>}

            {/* 4. Badges / Strengths */}
            <BadgesPanel
              badges={insights.badges}
              strengths={insights.strengths}
              weaknesses={insights.weaknesses}
              suggestions={insights.suggestions}
            />

            {/* 5. Generated README */}
            {readme && <ReadmeViewer readme={readme} username={currentUsername} isGenerated/>}

          </div>
        )}
      </main>
    </div>
  );
}
