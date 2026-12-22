'use client';

import React from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { Loader2 } from "lucide-react";

const squashSpring = {
  type: "spring" as const,
  stiffness: 520,
  damping: 28,
  mass: 0.6,
};

const snappySpring = {
  type: "spring" as const,
  stiffness: 600,
  damping: 50,
};

export type ButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "onAnimationStart" | "onDrag" | "onDragStart" | "onDragEnd"
> & {
  variant?: "primary" | "surface" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg" | "icon";
  elevation?: "sm" | "md";
  loading?: boolean;
  squash?: boolean;
  icon?: React.ReactNode;
};

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  elevation = "md",
  loading = false,
  squash = false,
  icon,
  className = "",
  disabled,
  style,
  ...props
}) => {
  const isDisabled = Boolean(disabled || loading);
  const isGrounded3D = variant !== "ghost";
  const pressDepth = elevation === "sm" ? 4 : 6;
  const isPressedLoading = Boolean(loading && isGrounded3D);

  const y = useMotionValue(isPressedLoading ? pressDepth : 0);

  const shadowColor =
    variant === "destructive"
      ? "#991b1b"
      : variant === "surface" && elevation === "md"
        ? "var(--accent-primary)"
        : "var(--accent-shadow)";

  const dynamicShadow = useTransform(y, (latest) => {
    const offset = Math.max(0, pressDepth - latest);
    if (offset <= 0.05) return "none";
    return `0 ${offset.toFixed(2)}px 0 ${shadowColor}`;
  });

  const showDynamicShadow = isGrounded3D && (!disabled || loading);

  const sizeClasses = {
    sm: "px-3.5 py-1.5 text-xs gap-1.5",
    md: "px-5 py-2.5 text-sm gap-2",
    lg: "px-7 py-3.5 text-base gap-2.5",
    icon: "h-10 w-10 sm:h-11 sm:w-11 p-0",
  }[size];

  const disabledOpacityClass = loading
    ? "disabled:opacity-50 disabled:grayscale-[40%] disabled:cursor-wait"
    : "disabled:opacity-50 disabled:grayscale-[40%] disabled:cursor-not-allowed";

  const variantClasses = {
    primary: `bg-[var(--accent-primary)] text-white border border-white/20 hover:brightness-110 ${disabledOpacityClass} disabled:hover:brightness-100`,
    surface: `bg-[var(--bg-surface)] text-[var(--fg-main)] border-2 border-[var(--accent-primary)] hover:bg-[var(--bg-canvas)] hover:ring-2 hover:ring-[var(--accent-primary)]/20 ${disabledOpacityClass} disabled:hover:ring-0`,
    ghost: `bg-transparent text-[var(--accent-primary)] hover:bg-[var(--bg-surface)] ${loading ? "disabled:cursor-wait" : "disabled:opacity-50 disabled:cursor-not-allowed"}`,
    destructive: `bg-[#dc2626] text-white hover:brightness-110 ${disabledOpacityClass} disabled:hover:brightness-100`,
  }[variant];

  const tapAnimation = isDisabled
    ? undefined
    : isGrounded3D
      ? squash
        ? { y: pressDepth, scaleX: 1.07, scaleY: 0.9 }
        : { y: pressDepth }
      : { scale: 0.97 };

  return (
    <motion.button
      disabled={isDisabled}
      aria-busy={loading || undefined}
      initial={false}
      animate={{ y: isPressedLoading ? pressDepth : 0 }}
      whileTap={tapAnimation}
      transition={
        squash
          ? { y: snappySpring, scaleX: squashSpring, scaleY: squashSpring }
          : snappySpring
      }
      style={{
        ...style,
        y,
        originY: squash ? 1 : 0.5,
        boxShadow: showDynamicShadow ? dynamicShadow : "none",
      }}
      className={`transform-gpu inline-flex items-center justify-center font-semibold lowercase rounded-full transition-[background-color,border-color,filter,opacity] duration-100 ease-out select-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]/50 ${sizeClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
      ) : (
        icon && <span className="inline-flex shrink-0">{icon}</span>
      )}
      {size !== "icon" && children}
      {size === "icon" && !loading && !icon && children}
    </motion.button>
  );
};
