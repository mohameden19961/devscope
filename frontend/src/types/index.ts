export interface GitHubProfile {
  login: string; name: string | null; avatar_url: string; bio: string | null;
  blog: string | null; location: string | null; email: string | null; company: string | null;
  public_repos: number; followers: number; following: number;
  html_url: string; created_at: string; updated_at: string;
}
export interface GitHubRepo {
  id: number; name: string; full_name: string; description: string | null;
  html_url: string; stargazers_count: number; forks_count: number;
  language: string | null; size: number; updated_at: string; created_at: string;
  topics: string[]; fork: boolean; languages?: Record<string, number>;
}
export interface LangStat { lang: string; bytes: number; percent: number; }
export interface Badge { emoji: string; label: string; desc: string; }
export interface AnalysisInsights {
  devType: string; score: number; langStats: LangStat[];
  detectedTools: string[]; generatedReadme: string;
  strengths: string[]; weaknesses: string[]; suggestions: string[];
  badges: Badge[];
  stats: {
    totalStars: number; totalForks: number; totalRepos: number;
    mostStarred: { name: string; stars: number; url: string } | null;
    largest: { name: string; sizeKb: number; url: string } | null;
  };
}
export interface AnalysisLog { message: string; ts: number; }
export interface ProgressState { step: number; total: number; label: string; }
export type AnalysisState = "idle" | "connecting" | "analyzing" | "complete" | "error";
