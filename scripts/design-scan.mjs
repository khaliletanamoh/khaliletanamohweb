import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const SRC = process.env.SRC || ".";
const TOK = process.env.TOK || "tokens";
const SCAN_ALL = process.env.SCAN_ALL === "1";
const UI_EXT = /\.(css|scss|tsx|jsx|ts|js|vue|svelte|html|astro)$/i;
const IGNORE = /(?:^|[\\/])(node_modules|\.next|dist|build|\.git)(?:[\\/]|$)/;

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (IGNORE.test(file)) continue;
    if (entry.isDirectory()) walk(file, out);
    else if (UI_EXT.test(file)) out.push(file);
  }
  return out;
}

let files = process.argv.slice(2).filter((file) => fs.existsSync(file));
let scope = "explicit";
if (!files.length) {
  if (!SCAN_ALL) {
    try {
      const changed = execSync("git diff --name-only HEAD", {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      });
      const untracked = execSync("git ls-files --others --exclude-standard", {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      });
      files = [...new Set(`${changed}\n${untracked}`.split(/\r?\n/).filter(Boolean))]
        .filter((file) => UI_EXT.test(file) && !IGNORE.test(file) && fs.existsSync(file));
      scope = "git changed";
    } catch {}
  }
  if (!files.length) {
    files = walk(SRC);
    scope = `all of ${SRC}`;
  }
}
if (!files.length) {
  console.log("SCAN: 0 UI files found");
  process.exit(0);
}

const checks = [
  ["colors", /(?<!href=["'])#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b|\b(?:rgba?|hsla?|oklch)\(/i, true],
  ["palette", /\b(?:bg|text|border|from|via|to|ring|fill|stroke|shadow|divide|outline|accent|caret|decoration|placeholder)-(?:(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|[1-9]00|950)|white|black)\b/],
  ["brand-alpha", /\b(?:bg|text|border|ring|fill|stroke|shadow|outline)-(?:brand|primary|accent)[a-z-]*\/\d+|rgba\(\s*var\(--(?:brand|primary|accent)|--brand-rgb|color-mix\(/i],
  ["gradients", /linear-gradient|radial-gradient|conic-gradient|bg-gradient-to-|bg-linear-to-|bg-clip-text|text-transparent|\b(?:from|via|to)-(?:brand|primary|accent|transparent|black|white|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|\[)|\bblur-(?:2xl|3xl)\b|blur\(\s*[4-9]\dpx|\b(?:aurora|mesh|orb)\b/i],
  ["pills", /(?:class(?:Name)?\s*=\s*[^>]*|\.)\b(?:badge|chip|pill|eyebrow|kicker|overline|tagline|tag)\b/i],
  ["badge-copy", />\s*(?:NEW|BETA|POPULAR|MOST POPULAR|COMING SOON|AI-POWERED|FEATURED)\s*</i],
  ["uppercase", /\buppercase\b|text-transform:\s*uppercase|small-caps|\btracking-(?:wide|wider|widest)\b|letter-spacing:\s*0?\.[0-9]/i],
  ["side-stripe", /\bborder-(?:l|r|s|e)-(?:[2-9]|\[)|border-(?:left|right|inline-start|inline-end):\s*[2-9]px/i],
  ["glass", /backdrop-blur|backdrop-filter/i],
  ["motion", /hover:scale-(?:10[5-9]|1[1-9]\d)|animate-(?:bounce|ping)|\b(?:spring|wiggle)\b|transition-all|transition:\s*all|transition-\[?(?:width|height|padding|margin)|transition:\s*(?:width|height|padding|margin)/i],
  ["native", /<select\b|type=["'](?:checkbox|radio|date|time|range|color)["']|<(?:div|span)[^>]*onClick/i],
  ["fake-copy", /\b(?:lorem|ipsum|john doe|jane doe|acme|trusted by|seamless|cutting-edge|next-gen|empower|revolutioni[sz]e|supercharge|unlock the power|ai-powered)\b/i],
  ["vh", /\b(?:100vh|h-screen|min-h-screen)\b/],
  ["emoji", /\p{Extended_Pictographic}/u],
  ["shapes", /\brounded-full\b|rounded-\[\d{3,}|border-radius:\s*\d{3,}px|\btext-(?:xs|\[1[0-3]px\])[^"'\n]*\bpx-[1-3](?:\.5)?\b|\bpx-[1-3](?:\.5)?\b[^"'\n]*\btext-(?:xs|\[1[0-3]px\])\b/, false, true],
  ["card-grids", /\bgrid-cols-[3-9]\b|repeat\(\s*(?:[3-9]|auto-fit|auto-fill)|\bcolumns-[3-9]\b/, false, true],
];

let hardFails = 0;
const hardOut = [];
const reviewOut = [];
for (const [name, pattern, skipTokens, isReview] of checks) {
  const hits = [];
  for (const file of files) {
    if ((skipTokens && file.includes(TOK)) || file.endsWith("design-scan.mjs")) continue;
    fs.readFileSync(file, "utf8").split(/\r?\n/).forEach((line, index) => {
      if (pattern.test(line)) hits.push(`${file}:${index + 1} | ${line.trim().slice(0, 120)}`);
    });
  }
  (isReview ? reviewOut : hardOut).push(`${name}=${hits.length}`);
  if (!isReview) hardFails += hits.length;
  if (hits.length) {
    console.log(`\n[${isReview ? "REVIEW" : "FAIL"}] ${name} (${hits.length})`);
    hits.slice(0, 6).forEach((hit) => console.log(`  ${hit}`));
  }
}
console.log(`\nPROOF 1: scan on ${files.length} files (${scope}): ${hardOut.join(" ")} | ${reviewOut.join(" ")}`);
process.exit(hardFails > 0 ? 1 : 0);
