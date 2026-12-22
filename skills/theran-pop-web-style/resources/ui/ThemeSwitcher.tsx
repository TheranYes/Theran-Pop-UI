'use client';

import React from "react";
import { useTheme, THEMES, type ThemeName } from "./ThemeProvider";
import { TactilePopover } from "./TactilePopover";
import { Palette, Check } from "lucide-react";

export interface ThemeSwitcherProps {
  className?: string;
  compact?: boolean;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  className = "",
  compact = false,
}) => {
  const { theme, setTheme, currentThemeMeta } = useTheme();

  return (
    <TactilePopover
      className={className}
      align="right"
      panelClassName="w-52 p-2"
      trigger={({ isOpen, toggle }) => (
        <button
          type="button"
          onClick={toggle}
          aria-label="Change color theme"
          aria-expanded={isOpen}
          className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold lowercase text-white shadow-[0_4px_0_var(--accent-shadow)] transition-all duration-150 select-none cursor-pointer focus:outline-none hover:brightness-110 active:translate-y-1 active:shadow-none border border-white/20"
        >
          <span
            className="h-3 w-3 rounded-full border border-white/60"
            style={{ backgroundColor: currentThemeMeta.canvas }}
          />
          {!compact && <span className="tracking-wide">{currentThemeMeta.label}</span>}
          <Palette className="h-3.5 w-3.5 opacity-85 transition-transform duration-150 group-hover:rotate-12" />
        </button>
      )}
    >
      {({ close }) => (
        <>
          <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--fg-muted)] opacity-80">
            preset themes
          </div>

          <div className="flex flex-col gap-1 mt-1">
            {THEMES.map((t) => {
              const isSelected = theme === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTheme(t.id as ThemeName);
                    close();
                  }}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium lowercase transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? "bg-[var(--accent-primary)] text-white shadow-[0_2px_0_var(--accent-shadow)] font-semibold"
                      : "text-[var(--fg-main)] hover:bg-[var(--bg-surface)]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/15"
                      style={{ backgroundColor: t.accent }}
                    />
                    <span>{t.label}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-3 w-3 rounded-full border border-black/10"
                      style={{ backgroundColor: t.canvas }}
                    />
                    {isSelected && <Check className="ml-1 h-3.5 w-3.5 stroke-[2.5]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}
    </TactilePopover>
  );
};

export default ThemeSwitcher;
