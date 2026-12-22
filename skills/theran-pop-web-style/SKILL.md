---
name: theran-pop-web-style
description: >-
  Apply Heran Mei's Neo-Pop Tactile design system, CSS theme tokens, custom
  rounded-full scrollbar, motion physics, and canonical React/Next.js UI
  components. Use when the user invokes /theran-pop-web-style, asks to style a
  React/Next.js site with Heran's tactile style, or wants to audit UI against
  this design system.
---

# Theran Pop Web Style

Scaffold and enforce the **Neo-Pop Tactile Design System** in a React / Next.js + Tailwind CSS v4 project.

Before writing UI code, review [references/design-system.md](./references/design-system.md) for the complete token specification, UX laws, and anti-patterns.

---

## Step 1: Preflight Check

Inspect the target repository's `package.json`:
1. Confirm React and Next.js (or Vite/React) plus Tailwind CSS v4 (`@import "tailwindcss";` in CSS).
2. Ensure `motion` and `lucide-react` are installed. If either is missing, install them:
   `npm install motion lucide-react`
3. Check font setup: load `Outfit` (`--font-outfit`) in the root layout (`next/font/google` in Next.js, or `@fontsource/outfit` / Google Fonts `<link>` + `:root { --font-outfit: "Outfit", sans-serif; }` in Vite/React) and set `body { font-family: var(--font-outfit); }`.

---

## Step 2: Obtain the Canonical Source Files

Prefer the latest pushed source from GitHub (`TheranYes/heran-portfolio-new` on `main`), falling back to the bundled snapshot in `./resources/` if offline or if a fetch fails:

- **GitHub Raw Base:** `https://raw.githubusercontent.com/TheranYes/heran-portfolio-new/main`
  - UI Kit: `src/components/ui/{Button,Card,Chip,Input,Slider,Skeleton,TactileModal,TactilePopover,UnderlineTabs,PillDock,TypingText,WaveCanvas,ThemeProvider,ThemeSwitcher,index}.tsx` (`.ts` for `index.ts`)
  - Tokens & Scrollbar reference: `src/app/globals.css`
- **Local Bundled Fallback:**
  - `./resources/tokens-and-scrollbar.css`
  - `./resources/ui/*`

Only copy the UI primitives the target app actually needs (plus `ThemeProvider` and `index.ts` exports trimmed to match, or the full kit if building a multi-screen tool). Note that `ThemeSwitcher.tsx` imports `./ThemeProvider` and `./TactilePopover`.

---

## Step 3: Install Theme Tokens, Keyframes & Custom Scrollbar

Merge `./resources/tokens-and-scrollbar.css` (or the latest token/scrollbar blocks from `globals.css`) into the target project's `globals.css` (keep a single `@import "tailwindcss";` at the top if already present):
- Include all 5 preset colorways (`berry` default, `matcha`, `lavender`, `sky`, `midnight`) and dynamic alias variables (`--background`, `--foreground`, `--title-accent`, etc.).
- Include `@keyframes wave-drift`, `.animate-wave-drift`, `.animate-wave-drift-reverse`, `@keyframes dash-march-cw`, and `.animate-dash-march`.
- Include the `rounded-full` translucent accent scrollbar (`*::-webkit-scrollbar` + `@supports not selector(::-webkit-scrollbar)` Firefox fallback).
- Wrap the root layout in `<ThemeProvider defaultTheme="berry">` (with `suppressHydrationWarning` on `<html>`).

---

## Step 4: Enforce Core Visual Rules & Anti-Patterns

Apply these rules strictly across every page and custom component you write:

1. **No `Sparkles` Icons:** Never use `Sparkles` or magic-wand icons. Default to `lucide-react` consistently; use `Bot` if an AI feature genuinely needs an icon.
2. **Grounded 3D Pressable Buttons:** `Button` highlights on hover (`hover:brightness-110` / surface ring) rather than floating upward. Press depth uses `motion` (`useMotionValue` + `useTransform`) so `boxShadow` tracks `pressDepth - y` frame-for-frame, and `loading` buttons stay depressed (`y = pressDepth`, `opacity-50`, `grayscale-[40%]`).
3. **Flat Motion Controls:** Do **not** add 3D extrusion shadows to `ToggleSwitch`, `Slider`, or `Checkbox`. Reserve `0 Xpx 0` depth for pressable buttons and core surfaces (`PillDock`, `SearchBar`, `TactileModal`, `TactilePopover`, `Card tactileDepth`).
4. **Motion & Timing (`< 300ms`):**
   - Traveling indicators (`ToggleSwitch` thumb, `PillDock` selection circle) stretch horizontally along the travel axis and squash softly on arrival (`<= 240ms`).
   - Hide states default to opacity fade (`<= 200ms`); tab section switches fade in immediately without exit-fade delays.
   - Modals (`TactileModal`) spawn from trigger origin and close with a fade.
   - Adaptive/collapsing layout panels ease smoothly (`ease: [0.22, 1, 0.36, 1]`, `<= 250ms`).
5. **Typography & Clean Copy:** All-lowercase headings, buttons, tabs, and badges; `tabular-nums` on all counters, timers, metrics, and hex/percent readouts; zero filler badges (`NEW`, `BETA`, `PRO`) or redundant subtitles.
6. **UX Laws:** Generous Fitts's-law hit targets, progressive disclosure over walls of options, and Postel's-law input normalization (e.g. hex parsing).

---

## Step 5: Verify

After applying the style and components:
1. Run `npx eslint` (or `npm run lint`) on modified files.
2. Run `npx tsc --noEmit`.
3. Run the production build (`npm run build`) and fix any errors before finishing.
