'use client';

import React, { useEffect, useRef } from "react";
import { motion, useAnimate } from "motion/react";

const dockSpring = { type: "spring" as const, stiffness: 500, damping: 30 };

export type DockItem = {
  id: string;
  label: string;
  icon: React.ElementType;
  onClick?: () => void;
  isActive?: boolean;
};

export const PillDock: React.FC<{
  items: DockItem[];
  embedded?: boolean;
  layoutId?: string;
  className?: string;
}> = ({
  items,
  embedded = false,
  layoutId = "pillDockSelection",
  className = "",
}) => {
    const activeId = items.find((item) => item.isActive)?.id ?? null;
    const prevActiveIdRef = useRef<string | null>(activeId);
    const [selectionScope, animateSelection] = useAnimate<HTMLDivElement>();

    useEffect(() => {
      if (prevActiveIdRef.current === activeId) return;
      prevActiveIdRef.current = activeId;
      if (selectionScope.current) {
        void animateSelection(
          selectionScope.current,
          {
            scaleX: [1, 1.38, 0.92, 1],
            scaleY: [1, 0.82, 1.05, 1],
          },
          {
            duration: 0.15,
            times: [0, 0.35, 0.72, 1],
            ease: "easeOut",
          }
        );
      }
    }, [activeId, animateSelection, selectionScope]);

    const containerClass = embedded
      ? `flex justify-center ${className}`
      : `fixed bottom-6 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none ${className}`;

    return (
      <nav className={containerClass} aria-label="Dock navigation">
        <div className="pointer-events-auto flex items-end gap-3 sm:gap-6 rounded-full bg-[var(--accent-primary)] px-5 py-2.5 sm:px-7 sm:py-3.5 shadow-[0_8px_0_var(--accent-shadow)] border border-white/25">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={`group flex flex-col items-center gap-1 text-xs font-medium lowercase text-white transition-all duration-150 hover:-translate-y-1 focus:outline-none cursor-pointer ${item.isActive ? "opacity-100 font-bold" : "opacity-85 hover:opacity-100"
                  }`}
              >
                <div className="relative flex h-9 w-9 items-center justify-center rounded-full">
                  {item.isActive ? (
                    <motion.div
                      ref={selectionScope}
                      layoutId={layoutId}
                      transition={{ layout: dockSpring }}
                      className="absolute inset-0 rounded-full bg-white/30 shadow-inner"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full transition-colors duration-150 group-hover:bg-white/15"
                    />
                  )}
                  <Icon className="relative z-10 h-5 w-5" />
                </div>
                <span className="tracking-wide text-[11px] sm:text-xs">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    );
  };
