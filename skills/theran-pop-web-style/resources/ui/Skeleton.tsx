'use client';

import React from "react";
import { AnimatePresence, motion } from "motion/react";

export type SkeletonProps = {
  className?: string;
  rounded?: "md" | "2xl" | "full";
};

export const Skeleton: React.FC<SkeletonProps> = ({
  className = "h-4 w-full",
  rounded = "2xl",
}) => {
  const radiusClass = {
    md: "rounded-md",
    "2xl": "rounded-2xl",
    full: "rounded-full",
  }[rounded];

  return (
    <div
      aria-hidden="true"
      className={`animate-pulse bg-[var(--accent-primary)]/18 ${radiusClass} ${className}`}
    />
  );
};

export type LoadingOutlineProps = {
  visible: boolean;
  radius?: number;
  strokeWidth?: number;
  className?: string;
};

export const LoadingOutline: React.FC<LoadingOutlineProps> = ({
  visible,
  radius = 16,
  strokeWidth = 2,
  className = "",
}) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.svg
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible ${className}`}
        >
          <rect
            x={strokeWidth / 2}
            y={strokeWidth / 2}
            width={`calc(100% - ${strokeWidth}px)`}
            height={`calc(100% - ${strokeWidth}px)`}
            rx={radius}
            ry={radius}
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray="6 6"
            className="animate-dash-march"
          />
        </motion.svg>
      )}
    </AnimatePresence>
  );
};
