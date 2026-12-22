# Neo-Pop Tactile Design System & UI Library

A portable, modular design system and component specification powering this portfolio, its interactive tools (`/pomo`, `/kotoba`, `/style`), and future React/Next.js projects.

> [!NOTE]
> This file is the **persistent source of truth across chats** for Stage 1 (in-repo canonical kit + `/style` showcase) and Stage 2 (the reusable `/theran-pop-web-style` plugin & skill).

---

## 1. Design Philosophy & Aesthetic Core

> [!NOTE]
> The desktop windowing metaphor (`Window.tsx`, `Character.tsx`) stays specific to the portfolio homepage (`/`). The portable UI system focuses on **tactile micro-interactions**, **soft pastel backdrops**, and **chunky physical UI elements**.

* **Zero-Blur Tactile Depth**: Depth comes from solid, directional 0-blur drop shadows (`box-shadow: 0 Xpx 0 var(--accent-shadow)`), giving components the physical presence of plastic badges, buttons, or game cartridges.
* **Continuous Soft Radii**: Heavy pill geometry (`rounded-full`) on navigation, tags, search bars, buttons, and custom scrollbars, paired with organic curved cards (`rounded-2xl`, `rounded-3xl`).
* **Themed Translucent Scrollbar**: Global `rounded-full` scrollbar thumb in `globals.css` using `color-mix(in srgb, var(--accent-primary) 40%, transparent)` (increasing to `70%` on hover and `100%` on active drag) with a transparent track.
* **Playful Micro-Physics**: Grounded 3D buttons highlight on hover and physically depress on press (translating downward while collapsing shadow depth, with optional eased `motion` squash-and-stretch), while pills/chips can lift subtly on hover.
* **Approachable Typography**: Geometric rounded sans-serif (`Outfit` via `--font-outfit`) with an intentional **all-lowercase** convention for titles, tabs, badges, and action labels.

---

## 2. Interaction, Motion & UX Laws (Required Standards)

Every component and page built with this system MUST adhere to these engineering rules, anti-patterns, and UX laws:

### Anti-Patterns (Strictly Avoid)
- **No Sparkles (`Sparkles`) Icons**: Do not use sparkle or magic-wand icons anywhere — they read like generic AI template clutter. If an AI feature genuinely needs an icon, use `Bot` from `lucide-react`.
- **No 3D Extrusion Depth on Non-Pressable Controls**: Keep `0 Xpx 0` drop shadows for pressable buttons and core container surfaces (`PillDock`, `SearchBar`, `TactileModal`, `TactilePopover`, `Card tactileDepth`). Motion/value controls like `ToggleSwitch`, `Slider`, and `Checkbox` stay flat.
- **No Upward Float on 3D Pressable Buttons**: 3D physical buttons stay grounded on hover (highlight instead of lifting upward); upward hover lift is reserved for pills/chips (`Chip`).

### Core Standards & UX Laws
1. **Consistent Icons (`lucide-react` default)**: Use `lucide-react` across UI primitives and `/style` (`Bot` for AI features, never `Sparkles`). Only use emojis when the user explicitly opts into an emoji-first UI.
2. **Loading States Built-In**: Interactive actions (buttons, search bars, async forms) support explicit `loading` states without shifting layout width. 3D pressable buttons remain depressed (`translateY` + collapsed shadow) with disabled transparency/greyed-out treatment while `loading` and spring back up once complete; container loaders can pair pulsing `Skeleton` blocks with `LoadingOutline` (clockwise marching dotted SVG border with fade-in).
3. **Origin-Aware Animation**: Popovers and modals animate outward from the trigger/interaction origin (`transformOrigin` on popovers; dynamic origin-to-center morphing on `TactileModal` with fade-only close).
4. **Interruptible Animation**: Prefer `motion/react` spring transitions over rigid CSS keyframes so rapid clicks/toggles reverse smoothly mid-flight without locking pointer events.
5. **Progressive Disclosure**: Show essential controls first; reveal secondary details, sliders, or customizers on demand instead of dumping every option on screen at once.
6. **Animate Useful Feedback (Frequency of Use & Travel Stretch)**:
   - High-frequency actions (typing, chip toggles, switches) use crisp, minimal motion (`< 200ms`).
   - Traveling indicators (toggle thumbs, dock selection circles) stretch horizontally along the axis of travel and squash lightly on arrival (`<= 240ms`).
   - Bigger milestone actions (modals, major CTAs) can use tactile squash-and-stretch spring physics.
   - Hide/exit states default to a clean opacity fade (`<= 200ms`), and tab section switches fade in immediately without slow exit delays.
   - Adaptive/dynamic components and collapsible panels that resize layouts default to smooth easing (`ease: [0.22, 1, 0.36, 1]`, `<= 250ms`) so containers and adjacent grids adjust naturally.
7. **Snappy Timing (`< 300ms`)**: Keep all UI transitions and spring settles under `300ms` (Doherty threshold: respond within `400ms` or it feels slow).
8. **Tabular Patterns (`tabular-nums`)**: Always apply `tabular-nums` to numeric readouts, counters, hex/HSB values, timers, and badges so digits never cause horizontal jitter.
9. **No Filler Badges or Redundant Labels**: Keep layouts clean and direct—no decorative `NEW` / `BETA` / `PRO` pills or multi-line redundant subtitles. Focus on the style and function.
10. **Foundational UX Laws**:
    - **Fitts's Law & Bigger Hit Areas**: Generous clickable targets (`>= 40px` for primary icon triggers) and larger hit areas around compact controls.
    - **Hick's Law & Miller's Law**: Chunk controls into ~5–7 items per group to keep decisions fast.
    - **Postel's Law**: Accept messy user input (e.g., hex codes with/without `#`, uppercase, whitespace) and normalize cleanly.
    - **Jakob's Law**: Match familiar patterns (`Escape` closes popovers/modals, outside-click dismisses menus, `Enter` submits forms).

---

## 3. Token Architecture & Multi-Theme Palettes

Every theme implements the same 8 CSS custom properties in `src/app/globals.css`:

1. `--bg-canvas`: Soft, low-contrast backdrop canvas.
2. `--bg-surface`: Slightly lifted surface for cards, inputs, and pill containers.
3. `--accent-primary`: Saturated brand accent for borders, headers, and primary actions.
4. `--accent-shadow`: Darker shade of the primary accent for 0-blur extrusion shadows.
5. `--wave-1`: Back ambient wave fill.
6. `--wave-2`: Front ambient wave fill.
7. `--fg-main`: High-contrast ink for primary text.
8. `--fg-muted`: Muted ink for secondary labels and placeholders.

### Predefined Colorways

| Token Role | Berry (Default) | Matcha / Sage | Lavender | Sky / Cyan | Midnight Dark |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#ffc5c6` | `#dcedd9` | `#ede4f8` | `#d8f0fa` | `#15161b` |
| `--bg-surface` | `#ffd6d7` | `#eaf7e8` | `#f4effd` | `#e7f7fd` | `#20222a` |
| `--accent-primary` | `#dc1755` | `#89bb68` | `#7c3aed` | `#6fc5d7` | `#f1416d` |
| `--accent-shadow` | `#c71243` | `#628a15` | `#5b21b6` | `#329ab8` | `#862b52` |
| `--wave-1` | `#ffbdbe` | `#cfe3cb` | `#e2d5f3` | `#c9e8f5` | `#232530` |
| `--wave-2` | `#ffa3a4` | `#bedcbd` | `#d5c2ee` | `#b8e0f1` | `#2b2d3b` |
| `--fg-main` | `#1c1b1b` | `#172317` | `#1c1527` | `#132229` | `#f3f4f6` |
| `--fg-muted` | `#5a4e50` | `#465546` | `#534763` | `#455660` | `#9ca3af` |

---

## 4. Canonical Component Inventory (`src/components/ui/`)

All portfolio tools (`/pomo`, `/kotoba`, `/style`) and shared portfolio elements consume these primitives directly so visual updates propagate sitewide:

- **`Button.tsx`**: Tactile pill & icon buttons (`variant`: `primary` | `surface` | `ghost` | `destructive`; `size`: `sm` | `md` | `lg` | `icon`; `elevation`: `sm` | `md`; `loading`, `squash`).
- **`Card.tsx`**: Surface panels (`tactileDepth`, `interactive`, `padding`: `sm` | `md` | `lg`).
- **`Chip.tsx`**: Static tags and interactive filter chips (`active`, `count` with `tabular-nums`, `tone`: `accent` | `surface`).
- **`Input.tsx`**:
  - `Input`: Tactile rounded-2xl text field with optional `label`, `icon`, `rightSlot`, `error`, and an accent-colored spring-eased custom caret.
  - `SearchBar`: Pill search form with loading spinner, submit button, accent-colored easing caret, and optional trailing action slot.
  - `ToggleSwitch`: Interruptible spring-animated switch.
  - `Checkbox`: Tactile checkbox with `lucide-react` `Check`.
- **`Slider.tsx`**: Flat tactile range slider with `tabular-nums` value readout and filled accent track.
- **`Skeleton.tsx`**: Tactile pulse placeholder (`Skeleton`) and clockwise-marching dotted loading border overlay (`LoadingOutline` with fade-in/out).
- **`TactilePopover.tsx`**: Origin-aware, interruptible `motion` popover with shared outside-click + `Escape` dismissal (`align`: `left` | `center` | `right`).
- **`UnderlineTabs.tsx`**: Spring `layoutId` underline tab switcher with optional `icon` and `badge` (`tabular-nums`).
- **`TactileModal.tsx`**: Origin-aware spring modal dialog with `Escape` and backdrop dismissal.
- **`PillDock.tsx`**: Floating or embedded (`embedded` prop) pill navigation dock.
- **`TypingText.tsx`**: Character fade-in/fade-out typing animation with an accent-colored `layoutId` spring-eased cursor.
- **`WaveCanvas.tsx`**: Ambient dual-wave SVG backdrop driven by `--wave-1` and `--wave-2`.
- **`ThemeProvider.tsx` & `ThemeSwitcher.tsx`**: Global preset context (`berry`, `matcha`, `lavender`, `sky`, `midnight`) and popover switcher.

---

## 5. Showcase Route (`/style`) & Stage 2 Roadmap

- **Stage 1 (`/style`)**: Public design-system workspace accessible from `tools i use` on `/`. Features a left-aligned hero, toggleable `WaveCanvas`, full-width core summary strip, responsive 3→4 column bento showcase grid, and a toggleable Theme Studio sidebar (scoped locally to `/style`) with Base & Accent HSB sliders, Light/Dark adaptive or unadaptive mode, stepped swatches, Postel's-law Hex copy/paste, and explicit `+` local theme saving with unsaved-change refresh protection.
- **Stage 2 (`/theran-pop-web-style` plugin & skill)**: Packages the canonical `src/components/ui/` kit (with offline snapshot in `resources/ui/`) + `globals.css` tokens + these 10 rules into a reusable plugin/skill pulling the latest files from GitHub/local repo for new React/Next.js apps.
