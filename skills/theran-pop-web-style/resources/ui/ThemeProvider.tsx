'use client';

import React, { createContext, useContext, useState, useEffect } from "react";

export type ThemeName = "berry" | "matcha" | "lavender" | "sky" | "midnight" | "custom";

export interface ThemeMeta {
  id: ThemeName;
  label: string;
  emoji: string;
  canvas: string;
  surface: string;
  accent: string;
  shadow: string;
  wave1: string;
  wave2: string;
  fgMain: string;
  fgMuted: string;
}

export interface CustomThemeTokens {
  canvas: string;
  surface: string;
  accent: string;
  shadow: string;
  wave1: string;
  wave2: string;
  fgMain: string;
  fgMuted: string;
}

export const DEFAULT_CUSTOM_TOKENS: CustomThemeTokens = {
  canvas: "#ffc5c6",
  surface: "#ffd6d7",
  accent: "#dc1755",
  shadow: "#c71243",
  wave1: "#ffbdbe",
  wave2: "#ffa3a4",
  fgMain: "#1c1b1b",
  fgMuted: "#5a4e50",
};

export const THEMES: ThemeMeta[] = [
  {
    id: "berry",
    label: "berry",
    emoji: "🍓",
    canvas: "#ffc5c6",
    surface: "#ffd6d7",
    accent: "#dc1755",
    shadow: "#c71243",
    wave1: "#ffbdbe",
    wave2: "#ffa3a4",
    fgMain: "#1c1b1b",
    fgMuted: "#5a4e50",
  },
  {
    id: "matcha",
    label: "matcha",
    emoji: "🍵",
    canvas: "#dcedd9",
    surface: "#eaf7e8",
    accent: "#89bb68",
    shadow: "#628a15",
    wave1: "#cfe3cb",
    wave2: "#bedcbd",
    fgMain: "#172317",
    fgMuted: "#465546",
  },
  {
    id: "lavender",
    label: "lavender",
    emoji: "🪻",
    canvas: "#ede4f8",
    surface: "#f4effd",
    accent: "#7c3aed",
    shadow: "#5b21b6",
    wave1: "#e2d5f3",
    wave2: "#d5c2ee",
    fgMain: "#1c1527",
    fgMuted: "#534763",
  },
  {
    id: "sky",
    label: "sky",
    emoji: "🌊",
    canvas: "#d8f0fa",
    surface: "#e7f7fd",
    accent: "#6fc5d7",
    shadow: "#329ab8",
    wave1: "#c9e8f5",
    wave2: "#b8e0f1",
    fgMain: "#132229",
    fgMuted: "#455660",
  },
  {
    id: "midnight",
    label: "midnight",
    emoji: "🌑",
    canvas: "#15161b",
    surface: "#20222a",
    accent: "#f1416d",
    shadow: "#862b52",
    wave1: "#232530",
    wave2: "#2b2d3b",
    fgMain: "#f3f4f6",
    fgMuted: "#9ca3af",
  },
];

interface ThemeContextType {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  currentThemeMeta: ThemeMeta;
  customTokens: CustomThemeTokens;
  updateCustomToken: (key: keyof CustomThemeTokens, value: string) => void;
  copyPresetToCustom: (presetId: ThemeName) => void;
  resetCustomTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "berry",
  setTheme: () => {},
  currentThemeMeta: THEMES[0],
  customTokens: DEFAULT_CUSTOM_TOKENS,
  updateCustomToken: () => {},
  copyPresetToCustom: () => {},
  resetCustomTheme: () => {},
});

const CUSTOM_CSS_PROPERTIES = [
  "--bg-canvas",
  "--bg-surface",
  "--accent-primary",
  "--accent-shadow",
  "--wave-1",
  "--wave-2",
  "--fg-main",
  "--fg-muted",
  "--shadow-sm",
  "--shadow-md",
  "--shadow-lg",
  "--border-tactile",
];

function applyCustomCss(tokens: CustomThemeTokens) {
  const root = document.documentElement;
  root.style.setProperty("--bg-canvas", tokens.canvas);
  root.style.setProperty("--bg-surface", tokens.surface);
  root.style.setProperty("--accent-primary", tokens.accent);
  root.style.setProperty("--accent-shadow", tokens.shadow);
  root.style.setProperty("--wave-1", tokens.wave1);
  root.style.setProperty("--wave-2", tokens.wave2);
  root.style.setProperty("--fg-main", tokens.fgMain);
  root.style.setProperty("--fg-muted", tokens.fgMuted);
  root.style.setProperty("--shadow-sm", `0 4px 0 ${tokens.shadow}`);
  root.style.setProperty("--shadow-md", `0 8px 0 ${tokens.shadow}`);
  root.style.setProperty("--shadow-lg", `0 12px 0 ${tokens.shadow}`);
  root.style.setProperty("--border-tactile", `2px solid ${tokens.accent}`);
}

function clearCustomCss() {
  const root = document.documentElement;
  CUSTOM_CSS_PROPERTIES.forEach((prop) => {
    root.style.removeProperty(prop);
  });
}

export const ThemeProvider: React.FC<{
  children: React.ReactNode;
  defaultTheme?: ThemeName;
}> = ({ children, defaultTheme = "berry" }) => {
  const [theme, setThemeState] = useState<ThemeName>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("app-theme") as ThemeName;
        if (saved && (saved === "custom" || THEMES.some((t) => t.id === saved))) {
          return saved;
        }
      } catch {
        // fallback
      }
    }
    return defaultTheme;
  });

  const [customTokens, setCustomTokens] = useState<CustomThemeTokens>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("app-custom-theme");
        if (saved) {
          return JSON.parse(saved);
        }
      } catch {
        // fallback
      }
    }
    return DEFAULT_CUSTOM_TOKENS;
  });

  // Synchronize active theme and CSS variables
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    if (theme === "custom") {
      applyCustomCss(customTokens);
    } else {
      clearCustomCss();
    }
  }, [theme, customTokens]);

  const setTheme = (newTheme: ThemeName) => {
    setThemeState(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    try {
      localStorage.setItem("app-theme", newTheme);
    } catch {
      // Ignore local storage write errors
    }
  };

  const updateCustomToken = (key: keyof CustomThemeTokens, value: string) => {
    setCustomTokens((prev) => {
      const updated = { ...prev, [key]: value };
      try {
        localStorage.setItem("app-custom-theme", JSON.stringify(updated));
      } catch {
        // Ignore
      }
      return updated;
    });
  };

  const copyPresetToCustom = (presetId: ThemeName) => {
    const found = THEMES.find((t) => t.id === presetId);
    if (found) {
      const newTokens: CustomThemeTokens = {
        canvas: found.canvas,
        surface: found.surface,
        accent: found.accent,
        shadow: found.shadow,
        wave1: found.wave1,
        wave2: found.wave2,
        fgMain: found.fgMain,
        fgMuted: found.fgMuted,
      };
      setCustomTokens(newTokens);
      try {
        localStorage.setItem("app-custom-theme", JSON.stringify(newTokens));
      } catch {
        // Ignore
      }
      setTheme("custom");
    }
  };

  const resetCustomTheme = () => {
    setCustomTokens(DEFAULT_CUSTOM_TOKENS);
    try {
      localStorage.setItem("app-custom-theme", JSON.stringify(DEFAULT_CUSTOM_TOKENS));
    } catch {
      // Ignore
    }
  };

  const currentThemeMeta: ThemeMeta =
    theme === "custom"
      ? {
          id: "custom",
          label: "custom",
          emoji: "🎨",
          ...customTokens,
        }
      : THEMES.find((t) => t.id === theme) || THEMES[0];

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        currentThemeMeta,
        customTokens,
        updateCustomToken,
        copyPresetToCustom,
        resetCustomTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
