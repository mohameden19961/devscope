/**
 * lib/languageColors.ts
 * Maps programming languages to their canonical colors (GitHub style)
 */

export const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  "C#": "#178600",
  Go: "#00ADD8",
  Rust: "#dea584",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  Scala: "#c22d40",
  Elixir: "#6e4a7e",
  Haskell: "#5e5086",
  Lua: "#000080",
  R: "#198CE7",
  MATLAB: "#e16737",
  Shell: "#89e051",
  PowerShell: "#012456",
  HTML: "#e34c26",
  CSS: "#563d7c",
  SCSS: "#c6538c",
  Sass: "#a53b70",
  Vue: "#41b883",
  Svelte: "#ff3e00",
  "Jupyter Notebook": "#DA5B0B",
  Dockerfile: "#384d54",
  HCL: "#844FBA",
  Makefile: "#427819",
  Nix: "#7e7eff",
  Vim: "#199f4b",
  "Emacs Lisp": "#c065db",
  Clojure: "#db5855",
  OCaml: "#3be133",
  Erlang: "#B83998",
  Crystal: "#000100",
  Nim: "#ffc200",
  Zig: "#ec915c",
  Assembly: "#6E4C13",
  Perl: "#0298c3",
  Groovy: "#4298b8",
  CoffeeScript: "#244776",
  "Objective-C": "#438eff",
  F: "#b845fc",
};

export function getLangColor(lang: string): string {
  return LANGUAGE_COLORS[lang] || "#8b949e";
}

/**
 * Generate a consistent color from a string (for unknown languages)
 */
export function stringToColor(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 50%, 55%)`;
}
