"use client";

export default function HeroSection({ onSearch }: { onSearch: (u: string) => void }) {
  void onSearch;
  return (
    <div className="flex flex-col items-center text-center px-2 pt-8 pb-4 animate-fade-up">

      {/* Badge */}
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold mb-6"
        style={{ background: "var(--accent-soft)", borderColor: "rgba(91,76,245,0.2)", color: "var(--accent)" }}>
        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse"/>
        Free · No account needed
      </div>

      {/* Headline */}
      <h1 className="text-[2.2rem] sm:text-5xl font-bold leading-[1.08] tracking-tight mb-4"
        style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
        Analyze any
        <br/>
        <span style={{ color: "var(--accent)" }}>GitHub developer.</span>
      </h1>

      {/* Subtitle */}
      <p className="text-sm sm:text-base max-w-xs sm:max-w-md leading-relaxed mb-8"
        style={{ color: "var(--ink-muted)" }}>
        Enter a GitHub username and get a complete picture of their skills, tools, and projects in seconds.
      </p>

      {/* Feature grid */}
      <div className="grid grid-cols-2 gap-2.5 w-full max-w-xs sm:max-w-sm mb-8">
        {[
          { icon: "🎯", title: "Developer type",    sub: "Frontend, Backend, Mobile..." },
          { icon: "🛠️", title: "Tools detected",    sub: "React, Flutter, Docker..." },
          { icon: "📊", title: "Language breakdown", sub: "Every language used" },
          { icon: "📄", title: "Profile README",     sub: "Generated just for you" },
        ].map((f) => (
          <div key={f.title} className="card p-3.5 text-left">
            <div className="text-xl mb-1.5">{f.icon}</div>
            <div className="text-xs font-bold mb-0.5" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
              {f.title}
            </div>
            <div className="text-[10px] leading-tight" style={{ color: "var(--ink-muted)" }}>{f.sub}</div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="flex items-center gap-6 sm:gap-10">
        {[
          { v: "30+", l: "Languages" },
          { v: "20+", l: "Frameworks" },
          { v: "Free", l: "Forever" },
        ].map((s) => (
          <div key={s.l} className="text-center">
            <div className="text-lg font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>{s.v}</div>
            <div className="text-[10px]" style={{ color: "var(--ink-muted)" }}>{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
