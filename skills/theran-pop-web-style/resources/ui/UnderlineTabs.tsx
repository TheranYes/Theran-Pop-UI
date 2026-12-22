'use client';

import React from "react";
import { motion } from "motion/react";

const tabSpring = { type: "spring" as const, stiffness: 480, damping: 34 };

export type UnderlineTabItem<T extends string = string> = {
  id: T;
  label: string;
  icon?: React.ReactNode;
  badge?: number | string;
};

export type UnderlineTabsProps<T extends string = string> = {
  tabs: UnderlineTabItem<T>[];
  activeTab: T;
  onChange: (id: T) => void;
  layoutId?: string;
  ariaLabel?: string;
  className?: string;
};

export function UnderlineTabs<T extends string = string>({
  tabs,
  activeTab,
  onChange,
  layoutId = "underlineTabs",
  ariaLabel = "Tabs",
  className = "",
}: UnderlineTabsProps<T>) {
  return (
    <nav
      className={`flex items-center gap-1 sm:gap-2 select-none ${className}`}
      aria-label={ariaLabel}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`relative flex items-center gap-1.5 sm:gap-2 rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm font-black lowercase transition-colors duration-150 cursor-pointer hover:bg-[var(--accent-primary)]/10 ${
              isActive
                ? "text-[var(--accent-primary)]"
                : "text-[var(--fg-muted)] hover:text-[var(--fg-main)]"
            }`}
          >
            {tab.icon && <span className="inline-flex shrink-0">{tab.icon}</span>}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span className="rounded-full bg-[var(--accent-primary)]/15 px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-[var(--accent-primary)]">
                {tab.badge}
              </span>
            )}

            {isActive && (
              <motion.div
                layoutId={layoutId}
                transition={tabSpring}
                className="absolute bottom-0 left-1 right-1 h-[3px] rounded-full bg-[var(--accent-primary)]"
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}
