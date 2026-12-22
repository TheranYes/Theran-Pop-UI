import React from "react";

export type ChipProps = {
  children: React.ReactNode;
  active?: boolean;
  tone?: "surface" | "accent";
  onClick?: () => void;
  className?: string;
  count?: number | string;
};

export const Chip: React.FC<ChipProps> = ({
  children,
  active = false,
  tone = "surface",
  onClick,
  className = "",
  count,
}) => {
  const isInteractive = typeof onClick === "function";

  const toneClasses =
    active || tone === "accent"
      ? "bg-[var(--accent-primary)] text-white shadow-[0_3px_0_var(--accent-shadow)]"
      : "bg-[var(--bg-surface)] text-[var(--fg-main)] border border-[var(--accent-primary)]/40";

  const hoverClasses = isInteractive
    ? active || tone === "accent"
      ? "cursor-pointer hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none"
      : "cursor-pointer hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:shadow-[0_2px_0_var(--accent-shadow)]"
    : "cursor-default hover:-translate-y-0.5 hover:shadow-sm";

  const badge =
    count !== undefined ? (
      <span
        className={`inline-flex items-center justify-center rounded-full px-1.5 py-0.2 text-[10px] font-bold tabular-nums ${
          active || tone === "accent"
            ? "bg-white/25 text-white"
            : "bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]"
        }`}
      >
        {count}
      </span>
    ) : null;

  const sharedClassName = `inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold lowercase transition-all duration-150 select-none focus:outline-none ${toneClasses} ${hoverClasses} ${className}`;

  if (!isInteractive) {
    return (
      <span className={sharedClassName}>
        <span>{children}</span>
        {badge}
      </span>
    );
  }

  return (
    <button type="button" onClick={onClick} className={sharedClassName}>
      <span>{children}</span>
      {badge}
    </button>
  );
};
