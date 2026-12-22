import React from "react";

export type CardProps = {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  tactileDepth?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  onClick?: () => void;
};

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  interactive = false,
  tactileDepth = false,
  padding = "md",
  onClick,
}) => {
  const paddingClass = {
    none: "",
    sm: "p-3.5 sm:p-4",
    md: "p-5 sm:p-6",
    lg: "p-6 sm:p-8",
  }[padding];

  return (
    <div
      onClick={onClick}
      className={`rounded-2xl sm:rounded-3xl bg-[var(--bg-surface)] text-[var(--fg-main)] transition-all duration-200 ${paddingClass} ${
        tactileDepth
          ? "shadow-[0_8px_0_var(--accent-shadow)] border-2 border-[var(--accent-primary)]"
          : "border border-[var(--accent-primary)]/20"
      } ${
        interactive
          ? "cursor-pointer hover:-translate-y-1 hover:shadow-md active:translate-y-0.5 select-none"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
};
