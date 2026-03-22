"use client";
/**
 * ReadmeViewer — Renders the generated README as a beautiful web page
 * NOT as raw markdown — styled HTML with proper sections
 */
import { useState } from "react";
import { Sparkles, Copy, Check, ChevronDown, ChevronUp } from "lucide-react";

interface Props { readme: string; username: string; isGenerated?: boolean; }

/** Parse the generated README markdown into structured sections */
function parseReadme(md: string) {
  const lines = md.split("\n");
  const sections: { type: string; content: string }[] = [];
  let current = { type: "text", content: "" };

  for (const line of lines) {
    if (line.startsWith("# ")) {
      if (current.content) sections.push(current);
      current = { type: "h1", content: line.slice(2) };
    } else if (line.startsWith("## ")) {
      if (current.content) sections.push(current);
      current = { type: "h2", content: line.slice(3) };
    } else if (line.startsWith("> ")) {
      if (current.content && current.type !== "quote") sections.push(current);
      if (current.type === "quote") { current.content += "\n" + line.slice(2); }
      else current = { type: "quote", content: line.slice(2) };
    } else if (line.startsWith("- **")) {
      if (current.type !== "list") { if (current.content) sections.push(current); current = { type: "list", content: "" }; }
      current.content += (current.content ? "\n" : "") + line.slice(2);
    } else if (line.startsWith("![")) {
      if (current.content) sections.push(current);
      current = { type: "badges", content: line };
    } else if (line.includes("|---|")) {
      // skip separator
    } else if (line.startsWith("|")) {
      if (current.type !== "table") { if (current.content) sections.push(current); current = { type: "table", content: "" }; }
      current.content += (current.content ? "\n" : "") + line;
    } else if (line.startsWith("*") && line.endsWith("*")) {
      if (current.content) sections.push(current);
      current = { type: "footer", content: line.replace(/\*/g, "") };
    } else if (line.trim()) {
      if (current.type === "h1" || current.type === "h2" || current.type === "badges" || current.type === "footer") {
        sections.push(current); current = { type: "text", content: line };
      } else {
        current.content += (current.content ? " " : "") + line;
      }
    } else {
      if (current.content) { sections.push(current); current = { type: "text", content: "" }; }
    }
  }
  if (current.content) sections.push(current);
  return sections;
}

function TableSection({ content }: { content: string }) {
  const rows = content.split("\n").filter(r => r.trim() && !r.includes("|---|"));
  if (rows.length < 2) return null;
  const headers = rows[0].split("|").filter(Boolean).map(h => h.trim());
  const body = rows.slice(1);
  return (
    <div className="overflow-x-auto rounded-xl border" style={{ borderColor: "var(--border)" }}>
      <table className="w-full text-sm">
        <thead>
          <tr style={{ background: "var(--surface-3)" }}>
            {headers.map((h, i) => (
              <th key={i} className="px-4 py-2.5 text-left text-xs font-bold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-display)", color: "var(--ink-muted)" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((row, ri) => {
            const cells = row.split("|").filter(Boolean).map(c => c.trim());
            return (
              <tr key={ri} className="border-t" style={{ borderColor: "var(--border)" }}>
                {cells.map((cell, ci) => (
                  <td key={ci} className="px-4 py-2.5" style={{ color: "var(--ink-soft)" }}>
                    {cell.includes("http") ? (
                      <a href={cell.replace(/.*\((.*)\)/, "$1")} target="_blank" rel="noopener noreferrer"
                        className="font-medium hover:underline" style={{ color: "var(--accent)" }}>
                        {cell.replace(/\[([^\]]+)\].*/, "$1")}
                      </a>
                    ) : cell}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function ReadmeViewer({ readme, username, isGenerated }: Props) {
  const [expanded, setExpanded] = useState(true);
  const [copied, setCopied] = useState(false);
  const sections = parseReadme(readme);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(readme);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b"
        style={{ borderColor: "var(--border)", background: isGenerated ? "var(--accent-soft)" : "var(--surface)" }}>
        <div className="flex items-center gap-2">
          <Sparkles size={15} style={{ color: "var(--accent)" }}/>
          <span className="font-bold text-sm" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
            Profile README
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
            style={{ background: "var(--accent)", color: "white" }}>
            Generated
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all"
            style={{ borderColor: "var(--border)", background: "var(--surface)", color: "var(--ink-soft)", fontFamily: "var(--font-display)" }}>
            {copied ? <><Check size={12} style={{ color: "var(--success)" }}/> Copied!</> : <><Copy size={12}/> Copy MD</>}
          </button>
          <button onClick={() => setExpanded(v => !v)} className="p-1.5 rounded-lg hover:bg-[var(--surface-3)]"
            style={{ color: "var(--ink-muted)" }}>
            {expanded ? <ChevronUp size={15}/> : <ChevronDown size={15}/>}
          </button>
        </div>
      </div>

      {/* Info banner */}
      <div className="px-5 py-2.5 text-xs border-b flex items-center gap-2"
        style={{ borderColor: "var(--border)", background: "#fffbeb", color: "#92400e" }}>
        <span>💡</span>
        <span>Copy this and paste it into <strong>{username}/{username}/README.md</strong> on GitHub</span>
      </div>

      {/* Rendered README */}
      {expanded && (
        <div className="p-5 sm:p-7 space-y-5">
          {sections.map((s, i) => {
            if (s.type === "h1") return (
              <h1 key={i} className="text-2xl sm:text-3xl font-bold"
                style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
                {s.content}
              </h1>
            );
            if (s.type === "h2") return (
              <div key={i}>
                <h2 className="text-base font-bold mb-3 pb-2 border-b flex items-center gap-2"
                  style={{ fontFamily: "var(--font-display)", color: "var(--ink)", borderColor: "var(--border)" }}>
                  {s.content}
                </h2>
              </div>
            );
            if (s.type === "quote") return (
              <div key={i} className="border-l-4 pl-4 py-1 rounded-r-lg italic"
                style={{ borderColor: "var(--accent)", background: "var(--accent-soft)", color: "var(--ink-soft)" }}>
                {s.content}
              </div>
            );
            if (s.type === "badges") return (
              <div key={i} className="flex flex-wrap gap-2">
                {s.content.match(/!\[([^\]]+)\]\(([^)]+)\)/g)?.map((badge, bi) => {
                  const url = badge.match(/\(([^)]+)\)/)?.[1] || "";
                  const alt = badge.match(/\[([^\]]+)\]/)?.[1] || "";
                  return url ? (
                    <img key={bi} src={url} alt={alt}
                      className="h-6 rounded"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}/>
                  ) : null;
                })}
              </div>
            );
            if (s.type === "list") return (
              <ul key={i} className="space-y-2">
                {s.content.split("\n").map((item, li) => {
                  const clean = item.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
                  return (
                    <li key={li} className="flex items-start gap-2.5 text-sm"
                      style={{ color: "var(--ink-soft)" }}>
                      <span className="mt-1 shrink-0 w-1.5 h-1.5 rounded-full"
                        style={{ background: "var(--accent)" }}/>
                      <span dangerouslySetInnerHTML={{ __html: clean }}/>
                    </li>
                  );
                })}
              </ul>
            );
            if (s.type === "table") return <TableSection key={i} content={s.content}/>;
            if (s.type === "footer") return (
              <p key={i} className="text-xs pt-4 border-t text-center"
                style={{ borderColor: "var(--border)", color: "var(--ink-muted)" }}>
                {s.content}
              </p>
            );
            if (s.type === "text" && s.content) return (
              <p key={i} className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                {s.content}
              </p>
            );
            return null;
          })}
        </div>
      )}
    </div>
  );
}
