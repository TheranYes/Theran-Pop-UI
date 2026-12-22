'use client';

import React from "react";

export type SliderProps = {
  value: number;
  onChange: (value: number) => void;
  onCommit?: () => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  valueLabel?: string;
  trackBackground?: string;
  className?: string;
  ariaLabel?: string;
};

export const Slider: React.FC<SliderProps> = ({
  value,
  onChange,
  onCommit,
  min = 0,
  max = 100,
  step = 1,
  label,
  valueLabel,
  trackBackground,
  className = "",
  ariaLabel,
}) => {
  const pct = max > min ? ((value - min) / (max - min)) * 100 : 0;

  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {(label || valueLabel) && (
        <div className="flex items-center justify-between text-xs font-semibold lowercase">
          {label && <span className="text-[var(--fg-main)] opacity-90">{label}</span>}
          {valueLabel && (
            <span className="font-bold tabular-nums text-[var(--fg-muted)]">
              {valueLabel}
            </span>
          )}
        </div>
      )}

      <div className="relative flex h-6 items-center">
        <div
          className="h-3 w-full rounded-full border-2 border-[var(--accent-primary)]/40 overflow-hidden"
          style={{
            background:
              trackBackground ||
              `linear-gradient(to right, var(--accent-primary) ${pct}%, var(--bg-surface) ${pct}%)`,
          }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-label={ariaLabel || label || "Slider"}
          onChange={(e) => onChange(Number(e.target.value))}
          onPointerUp={() => onCommit?.()}
          onKeyUp={() => onCommit?.()}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--accent-primary)] bg-white transition-transform duration-100"
          style={{ left: `${pct}%` }}
        />
      </div>
    </div>
  );
};
