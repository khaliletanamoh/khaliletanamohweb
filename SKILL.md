---
name: design-taste
description: "MUST load for ANY UI work, including tiny follow-up edits: building, editing, restyling, auditing, or redesigning pages, screens, components, CSS, Tailwind, dashboards, or landing pages. Enforces pure-neutral surfaces + exact brand hex, bans all AI slop, forces a 16-check Node scan before finishing, and requires a machine-verified 2-line PROOF."
---

# DESIGN TASTE — STRICT ENFORCEMENT SPEC

## ZERO-EXCEPTION BAN BLOCK (read first — repeated at bottom)

Applies to EVERY UI change: a full build or a one-line follow-up edit.
Only the user can lift a ban, by naming that exact element in the current prompt.
"Modern", "premium", "creative", or "make it pop" NEVER lift a ban.

NEVER:
1. Use any color outside the token file. No raw hex, `rgb()`, `hsl()`, `oklch()`, or default Tailwind colors (`green-100`, `gray-500`, `bg-white`). No pale, pastel, or tinted brand boxes. No opacity/alpha on `--brand`.
2. Use a gradient, gradient text, mesh, aurora, orb, or big ambient blur glow.
3. Use a pill, badge, chip, tag, status chip, eyebrow, kicker, overline, or uppercase tracked mini-label. Any non-clickable box around short text is banned regardless of border radius.
4. Use 3+ identical feature/step/stat cards in a row, a card inside a card, or an icon inside a colored square.
5. Use the template landing page (hero -> logos -> 3 cards -> 1-2-3 steps -> testimonials -> pricing -> gradient CTA).
6. Use emojis or sparkles as icons, invented logos, buzzword copy, or fake proof.
7. Use a colored side stripe (`border-l-4`), glass blur on cards, bouncy/spring hover (`scale-105`+), or layout-property animations (`transition-all`).

ALSO:
- Cannot follow a ban? **STOP and ASK.** Never skip, invent a color, or compromise silently.
- "Judgment call" and "breaking rules on purpose" do not exist here.
- Never reintroduce any pattern previously removed in this project.
- Never finish without running the Node SCAN and printing the 2-line PROOF.

---

## 1. NO-REGRESSION RULE

- Every edit touching UI is a full UI task—small edits are not exempt.
- Every pattern you remove or the user rejects stays banned permanently. Record it in `DESIGN.md` under `## Removed patterns` (create the file if missing) and read it at Gate 1 of every task.
- When editing an existing component, scan the **entire file**, not just your diff, and clean any ban violation inside it.
- Never copy markup containing banned patterns from another file.

---

## 2. THE 5 GATES (EVERY UI TASK)

1. **READ:** Read the token file, `DESIGN.md` (`## Removed patterns`), and target/adjacent components. No token file? Create one from Section 6. No brand hex anywhere? **STOP** and ask: `"What is your brand color (hex)?"`
2. **DECLARE:** Print this block BEFORE writing UI code:
   ```
   DECLARATION
   Brand: #xxxxxx (source: <file:line | user message>)
   Tokens: <path> (existing | created)
   Task: new build | edit | follow-up | audit | redesign
   Focal action: <the one action the user takes>
   Sections: 1 <name>:<composition>; 2 <name>:<composition>
   Waivers: none | <exact user words>
   ```
3. **BUILD:** Follow the 10 Iron Laws. Tokens only.
4. **SCAN (forced):** Run `node scripts/design-scan.mjs` (Section 8). Fix every hard fail and illegitimate review hit. Re-run until clean (exit code `0`).
5. **PROOF:** Print the 2-line PROOF (Section 9) copied directly from the final scan output. No scan = not done.

---

## 3. STOP AND ASK

STOP and ask the user before proceeding when:
1. No brand hex exists in the repo or prompt.
2. A design seems to need a color outside the token file.
3. The brand hex fails contrast (`< 3:1` for UI/large fills, `< 4.5:1` for small text).
4. A prompt or visual reference breaks a ban—build the compliant version, state the conflict in one line, and ask whether to lift that specific ban.
5. Shell access is unavailable—perform a line-by-line manual audit of every changed file and mark `(manual)` in `PROOF 1`.

---

## 4. THE 10 IRON LAWS

1. **Brand Color Lock:** Components only use `var(--token)` or mapped Tailwind tokens. Keep `--brand` coverage `<= 10%` of the viewport (primary buttons, active states, focus rings, links). Brand too loud? Make the element smaller—never wash it out into a pale box.
2. **Zero Gradients by Default:** Only allowed exception is a dark neutral scrim (`--scrim`) over a photo strictly for text legibility (or a single same-hue linear gradient ONLY if explicitly requested by the user).
3. **Zero Pills, Badges, or Uppercase Kickers:** Headings stand alone. Real live app status (e.g., Online, Paid) uses plain text in `--text-1`/`--text-2` with an optional 6–8px solid dot (`--brand`, `--warning`, `--danger`)—zero background box, zero border, zero pill.
4. **No Card Overload:** Cards are strictly for separable objects (product, file, person, listing). Features, steps, benefits, and stats use open hairline rows, split layouts, big numerals without boxes, asymmetric bentos, or tables.
5. **Structure Contract:** One focal action and one primary CTA per view. Marketing pages: hero + max 3 content sections + footer. Adjacent sections MUST use different compositions. Max 1 centered section per page. Text budget: Hero = 1 headline + 1 line (`<= 12` words) + 1 CTA; Card = 1 title + max 1 short detail.
6. **System Limits:** Max 2 font families, max 3 radius tokens, max 2 shadow levels, 4/8px spacing scale, one monochrome vector icon family. Never `border-left: 4px` callout stripes. `backdrop-blur` allowed ONLY on a modal scrim or floating nav (name it in `PROOF 2`).
7. **Disciplined Motion:** Max 1 subtle entrance per page. Hover/press `<= 150ms` ease-out, brightness or `scale <= 1.02` only. Animate `transform` and `opacity` only—never `transition: all` or layout properties. Honor `prefers-reduced-motion`.
8. **Project First:** Existing project tokens, fonts, and clean components override personal taste. Do not restyle unrequested areas.
9. **Honest Content:** Zero invented logos, testimonials, stats, names, or buzzwords ("seamless", "cutting-edge", "empower", "next-gen", "AI-powered", "supercharge"). Use real data or an honest empty state.
10. **Functional Accessibility Basics:** Real `<button>` and `<a>`; visible `<label for>` + `aria-describedby` errors; 5 states (default, hover, `:focus-visible`, active, disabled) + loading/empty/error; `>= 44px` touch targets; custom accessible switches (`role="switch"`), selects, and viewport-flipping portaled popovers; thin token scrollbars; `100dvh` (never `100vh`); tested at `360 / 768 / 1024 / 1440` with zero horizontal overflow (`min-w-0` on flex children).

---

## 5. BAN-TO-REPLACEMENT TABLE

| About to write | Write instead |
|---|---|
| `bg-green-100`, `bg-brand/10`, pale brand box | `--surface-1` / `--surface-2` + `1px solid var(--border-subtle)` |
| `text-gray-500`, raw `#hex` | `--text-2` / `--text-3` token |
| Gradient heading, button, banner, or mesh glow | Solid `--bg` / `--brand` + typographic scale & 1px surface steps |
| Pill, badge, chip, or uppercase eyebrow label | Delete it; heading stands alone (live status = 8px dot + plain text) |
| 3 feature cards with icon squares | Open hairline list, split layout with real UI, or structured table |
| "1-2-3" circles, fake logo strip, testimonials | Real flow/UI, real proof, or omit completely |
| `border-l-4` callout / glass card / nested box | Single opaque surface step + bold title |
| `hover:scale-105` / `transition-all` | `150ms` ease-out opacity/brightness or `transform` (`<= 1.02`) |
| Emojis or sparkles in UI copy | Monochrome vector icon (only if functional) or plain text |

---

## 6. PURE NEUTRAL TOKEN CONTRACT (WCAG-VERIFIED)

Surfaces and text are **100% pure neutral (`R=G=B`)** so neutral boxes NEVER look like pale brand tints. All text tokens pass `>= 4.5:1` (`--text-1 >= 13:1`) and `--border-control` passes `>= 3.0:1` on ALL four surfaces in both themes.

**Tailwind Lockout:** Map these tokens inside `theme.colors` (NOT `theme.extend.colors`) so default names like `green-100` and `indigo-500` cease to exist.

```css
:root {
  /* Replace ONLY --brand, --brand-hover, --on-brand with project hex (never guess) */
  --brand: #111111;         --brand-hover: #292929;   --on-brand: #ffffff;   --ring: var(--brand);

  /* Pure Neutral Light Surfaces (ZERO brand tint) */
  --bg: #ffffff;            --surface-1: #f7f7f7;     --surface-2: #eeeeee;  --surface-3: #e4e4e4;
  --border-subtle: #e4e4e4; --border-strong: #c4c4c4; --border-control: #767676;

  /* Pure Neutral Ink (text-1 >= 14.8:1 | text-2 >= 6.1:1 | text-3 >= 4.5:1 on all surfaces) */
  --text-1: #111111;        --text-2: #525252;        --text-3: #666666;

  /* Functional & State Tokens (zero pale brand fills) */
  --selected: #ebebeb;      --danger: #c81e1e;        --warning: #9a4a00;
  --thumb: #ffffff;         --scrim: rgba(0, 0, 0, 0.55);

  /* System Scales */
  --radius-sm: 6px;         --radius-md: 10px;        --radius-lg: 16px;
  --shadow-1: 0 1px 2px rgba(0,0,0,.08);              --shadow-2: 0 8px 24px -4px rgba(0,0,0,.18);
}

[data-theme="dark"] {
  --bg: #0a0a0a;            --surface-1: #141414;     --surface-2: #1e1e1e;  --surface-3: #282828;
  --border-subtle: #262626; --border-strong: #3d3d3d; --border-control: #737373;
  --text-1: #f5f5f5;        --text-2: #b3b3b3;        --text-3: #949494;
  --selected: #262626;      --danger: #f87171;        --warning: #fbbf24;
}

::selection { background: var(--brand); color: var(--on-brand); }
input, textarea { caret-color: var(--brand); }
```

*`--selected` is strictly for the single active row, tab, or menu item—never cards or callouts. `--danger` and `--warning` are for text, icons, and 1px borders/dots only—never pastel background boxes.*

---

## 7. TASK MODES

- **BUILD / EDIT:** Reuse existing tokens/components; run Gates 1–5.
- **AUDIT:** Run `SCAN_ALL=1 node scripts/design-scan.mjs`. Rank findings: Critical (broken function/contrast/responsive) -> Important (all ban hits/missing states) -> Polish. If asked "just check", report only.
- **IDEATE / CREATIVE:** State the one user goal, name the default AI cliché you are avoiding, propose 2–3 distinct directions with honest trade-offs, and flag weak ideas directly. Creativity never lifts a ban.
- **REFERENCE (screenshot/HTML):** Extract 1–2 structural/motion traits only—NEVER copy the reference's palette, brand, logos, or copy. Write `Taking / Structure / NOT taking` before coding.
- **REDESIGN:** Run SCAN first; list every slop pattern and word count before editing; rebuild structure (not a coat of paint) without adding unrequested features; re-scan and compare word counts.

---

## 8. MANDATORY PRE-FINISH SCAN (WINDOWS + MAC + LINUX)

Save once as `scripts/design-scan.mjs` (if missing) and run `node scripts/design-scan.mjs` at Gate 4. Auto-detects git changed files, falls back to `SRC` (`src`), skips `--colors` on token files (`TOK=tokens`), and exits with code `1` on any hard violation.

```js
// scripts/design-scan.mjs
import fs from "fs";
import path from "path";
import { execSync } from "child_process";

const SRC = process.env.SRC || "src";
const TOK = process.env.TOK || "tokens";
const SCAN_ALL = process.env.SCAN_ALL === "1";
const UI_EXT = /\.(css|scss|tsx|jsx|ts|js|vue|svelte|html|astro)$/i;
const IGNORE = /(?:^|[\\/])(node_modules|\.next|dist|build|\.git)(?:[\\/]|$)/;

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (IGNORE.test(p)) continue;
    if (e.isDirectory()) walk(p, out);
    else if (UI_EXT.test(p)) out.push(p);
  }
  return out;
}

let files = process.argv.slice(2).filter((f) => fs.existsSync(f));
let scope = "explicit";
if (!files.length) {
  if (!SCAN_ALL) {
    try {
      const a = execSync("git diff --name-only HEAD", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
      const b = execSync("git ls-files --others --exclude-standard", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
      files = [...new Set(`${a}\n${b}`.split(/\r?\n/).filter(Boolean))].filter((f) => UI_EXT.test(f) && !IGNORE.test(f) && fs.existsSync(f));
      scope = "git changed";
    } catch {}
  }
  if (!files.length) { files = walk(SRC); scope = `all of ${SRC}`; }
}
if (!files.length) { console.log("SCAN: 0 UI files found"); process.exit(0); }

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
  ["card-grids", /\bgrid-cols-[3-9]\b|repeat\(\s*(?:[3-9]|auto-fit|auto-fill)|\bcolumns-[3-9]\b/, false, true]
];

let hardFails = 0;
const hardOut = [], revOut = [];
for (const [name, rx, skipTok, isReview] of checks) {
  const hits = [];
  for (const f of files) {
    if ((skipTok && f.includes(TOK)) || f.endsWith("design-scan.mjs")) continue;
    fs.readFileSync(f, "utf8").split(/\r?\n/).forEach((line, i) => {
      if (rx.test(line)) hits.push(`${f}:${i + 1} | ${line.trim().slice(0, 120)}`);
    });
  }
  (isReview ? revOut : hardOut).push(`${name}=${hits.length}`);
  if (!isReview) hardFails += hits.length;
  if (hits.length) {
    console.log(`\n[${isReview ? "REVIEW" : "FAIL"}] ${name} (${hits.length})`);
    hits.slice(0, 6).forEach((h) => console.log("  " + h));
  }
}
console.log(`\nPROOF 1: scan on ${files.length} files (${scope}): ${hardOut.join(" ")} | ${revOut.join(" ")}`);
process.exit(hardFails > 0 ? 1 : 0);
```

- **Hard fails (`colors` through `emoji`):** Must be `0` (`glass` allowed only on modal scrim / floating nav—name it in `PROOF 2`).
- **Reviews:** `shapes` must ONLY be avatars, switches, spinners, real buttons, or inputs; `card-grids` must ONLY be real data lists (products/files/people).
- **Manual checks (verify before PROOF):** M1 no template sequence or repeated adjacent layouts; M2 max 1 primary CTA per view; M3 text fits IL5 budget; M4 zero pale boxes or nested boxes; M5 checked at `360/768/1024/1440` (or state `visual checks not run`).

**Auto-Enforce Hook (Recommended):** Wire `node scripts/design-scan.mjs` into your agent's `PostToolUse` hook (for Write/Edit tools) or a Git `pre-commit` hook so violations fail automatically without relying on agent memory.

---

## 9. REQUIRED 2-LINE PROOF

End EVERY UI reply with these exact 2 lines copied from the real final scan output (never fabricated):

```
PROOF 1: scan on <N> files (<git changed | all of src | manual>): colors=0 palette=0 brand-alpha=0 gradients=0 pills=0 badge-copy=0 uppercase=0 side-stripe=0 glass=0 motion=0 native=0 fake-copy=0 vh=0 emoji=0 | shapes=<n, justified> card-grids=<n, justified>
PROOF 2: brand=#xxxxxx | zero badges, zero pale boxes, zero gradients, zero slop | sections=<name:composition, ...> | waivers=<none | exact user words>
```

If any count remains `> 0` after 3 fix rounds, do NOT claim "zero slop"—state exactly what remains and why.

---

## 10. ALWAYS-ON GUARDRAIL (PASTE INTO `CLAUDE.md` / `AGENTS.md`)

```markdown
## UI Non-Negotiables (Always Active)
- Follow `design-taste.md` (Gates 1–5) on EVERY UI build, edit, or follow-up. Read `DESIGN.md` (`## Removed patterns`) first.
- NEVER add raw colors, default Tailwind colors, pale brand boxes, gradients, pills/badges/eyebrows, emojis, side stripes, card-in-card, or 3-column feature grids.
- Use pure-neutral surface tokens + 1px borders; reserve `--brand` for primary actions (`<= 10%` of view). If a rule cannot be met, STOP and ask.
- Run `node scripts/design-scan.mjs` on every changed UI file and end with the real 2-line PROOF.
```

---

## ZERO-EXCEPTION BAN BLOCK (REPEAT — READ LAST)

NEVER:
1. Raw colors, default Tailwind colors, pale/pastel brand boxes, or opacity on `--brand`.
2. Gradients, gradient text, mesh/aurora blobs, or big ambient blur glows.
3. Pills, badges, chips, tags, status chips, eyebrows, kickers, or uppercase tracked labels.
4. 3+ identical feature cards, nested cards, or icons inside colored squares.
5. Template landing pages, repeated adjacent layouts, or more than 1 centered section.
6. Emojis/sparkles as icons, buzzwords, invented logos, or fake proof.
7. Side stripes, glass blur on cards, bouncy hovers, or `transition-all`.

ALSO: **Cannot follow a ban? STOP and ASK. Log removed patterns in `DESIGN.md`. Run `node scripts/design-scan.mjs` and print the real 2-line PROOF.**
