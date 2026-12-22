# theran-pop-web-style

An importable Antigravity plugin & skill for **Heran Mei's Neo-Pop Tactile Design System** (showcased live at [heranmei.dev/style](https://heranmei.dev/style)).

## What's Included

- `skills/theran-pop-web-style/SKILL.md` — Step-by-step workflow to install tokens, custom scrollbar, motion rules, and UI primitives into any React / Next.js + Tailwind v4 project.
- `skills/theran-pop-web-style/references/design-system.md` — Full token table, motion guidelines, UX laws, and anti-patterns.
- `skills/theran-pop-web-style/resources/` — Offline snapshot of the canonical UI kit (`src/components/ui/*`) and `tokens-and-scrollbar.css`.
- `skills/theran-pop-web-style/scripts/sync-from-portfolio.ps1` — PowerShell helper to refresh `resources/` and `references/` from your local `heran-portfolio-new` repo.
- `assets/logo.png` — 256×256 transparent PNG plugin icon.

## Installation

### As an Antigravity Plugin (recommended)
Clone or copy this folder into your global plugins directory:

```powershell
git clone https://github.com/TheranYes/Theran-Pop-UI.git "$env:USERPROFILE\.gemini\config\plugins\theran-pop-web-style"
```

### As a Standalone Skill
Copy `skills/theran-pop-web-style` into your global skills folder (or a project's `.agents/skills/`):

```powershell
Copy-Item -Recurse ".\skills\theran-pop-web-style" "$env:USERPROFILE\.gemini\config\skills\theran-pop-web-style"
```

## Syncing Updates from `heran-portfolio-new`

Whenever you update components in `heran-portfolio-new`, run:

```powershell
.\skills\theran-pop-web-style\scripts\sync-from-portfolio.ps1
```

When the skill runs in a project, it also checks `https://raw.githubusercontent.com/TheranYes/heran-portfolio-new/main/...` so new projects can pull the latest pushed changes automatically.
