"use client";
import { useState, FormEvent } from "react";
import { Search, Loader2 } from "lucide-react";

interface SearchBarProps {
  onSearch: (username: string) => void;
  isLoading: boolean;
  initialValue?: string;
  compact?: boolean;
}

export default function SearchBar({ onSearch, isLoading, initialValue = "", compact = false }: SearchBarProps) {
  const [value, setValue] = useState(initialValue);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const t = value.trim();
    if (t && !isLoading) onSearch(t);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative flex items-center gap-2">
        {/* Input */}
        <div className="relative flex-1">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: "var(--ink-muted)" }}>
            {isLoading
              ? <Loader2 size={16} className="animate-spin" />
              : <Search size={16} />}
          </div>
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="GitHub username..."
            disabled={isLoading}
            autoComplete="off"
            spellCheck={false}
            className={`
              w-full pl-10 pr-4
              ${compact ? "py-2.5 text-sm" : "py-3.5 text-base"}
              rounded-2xl border outline-none
              transition-all duration-200
              disabled:opacity-50
            `}
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--ink)",
              fontFamily: "var(--font-body)",
            }}
            onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
            onBlur={(e) => e.target.style.borderColor = "var(--border)"}
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={isLoading || !value.trim()}
          className={`
            shrink-0 font-semibold rounded-2xl
            ${compact ? "px-5 py-2.5 text-sm" : "px-6 py-3.5 text-sm"}
            transition-all duration-200 active:scale-95
            disabled:opacity-40 disabled:cursor-not-allowed
          `}
          style={{
            background: "var(--ink)",
            color: "var(--surface)",
            fontFamily: "var(--font-display)",
          }}
        >
          {isLoading ? "Analyzing..." : "Analyze"}
        </button>
      </div>
    </form>
  );
}
