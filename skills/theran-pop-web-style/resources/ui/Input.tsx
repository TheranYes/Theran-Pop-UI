'use client';

import React, { useRef, useState } from "react";
import { motion, useAnimate } from "motion/react";
import { Check, Loader2, Search } from "lucide-react";

const switchSpring = { type: "spring" as const, stiffness: 540, damping: 30 };
const caretSpring = { type: "spring" as const, stiffness: 640, damping: 36 };

function useAccentCaret(type?: string) {
  const inputRef = useRef<HTMLInputElement>(null);
  const mirrorRef = useRef<HTMLSpanElement>(null);
  const [caret, setCaret] = useState<{ left: number; visible: boolean }>({
    left: 0,
    visible: false,
  });

  const syncCaret = () => {
    const input = inputRef.current;
    const mirror = mirrorRef.current;
    if (!input || !mirror) return;

    const isFocused = document.activeElement === input;
    if (!isFocused) {
      setCaret((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }

    const pos = input.selectionStart ?? input.value.length;
    const rawPrefix = input.value.slice(0, pos);
    mirror.textContent = type === "password" ? "•".repeat(rawPrefix.length) : rawPrefix;

    const styles = window.getComputedStyle(input);
    mirror.style.font = styles.font;
    mirror.style.letterSpacing = styles.letterSpacing;

    const padLeft = parseFloat(styles.paddingLeft) || 0;
    const padRight = parseFloat(styles.paddingRight) || 0;
    const textWidth = mirror.getBoundingClientRect().width;
    const maxLeft = Math.max(padLeft, input.clientWidth - padRight);
    const nextLeft = Math.min(maxLeft, Math.max(padLeft, padLeft + textWidth - input.scrollLeft));

    setCaret({ left: nextLeft, visible: true });
  };

  return { inputRef, mirrorRef, caret, syncCaret };
}

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
  rightSlot?: React.ReactNode;
  error?: string;
  tabular?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  icon,
  rightSlot,
  error,
  tabular = false,
  className = "",
  id,
  type,
  onChange,
  onFocus,
  onBlur,
  onKeyUp,
  onClick,
  onSelect,
  onScroll,
  ...props
}) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
  const { inputRef, mirrorRef, caret, syncCaret } = useAccentCaret(type);

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-semibold lowercase tracking-wide text-[var(--fg-main)] opacity-90"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center w-full overflow-hidden">
        {icon && (
          <span className="absolute left-3.5 z-10 text-[var(--accent-primary)] pointer-events-none flex items-center">
            {icon}
          </span>
        )}
        <span
          ref={mirrorRef}
          aria-hidden="true"
          className="pointer-events-none invisible fixed -top-[9999px] left-0 whitespace-pre"
        />
        <input
          ref={inputRef}
          id={inputId}
          type={type}
          onChange={(e) => {
            onChange?.(e);
            syncCaret();
          }}
          onFocus={(e) => {
            onFocus?.(e);
            syncCaret();
          }}
          onBlur={(e) => {
            onBlur?.(e);
            syncCaret();
          }}
          onKeyUp={(e) => {
            onKeyUp?.(e);
            syncCaret();
          }}
          onClick={(e) => {
            onClick?.(e);
            syncCaret();
          }}
          onSelect={(e) => {
            onSelect?.(e);
            syncCaret();
          }}
          onScroll={(e) => {
            onScroll?.(e);
            syncCaret();
          }}
          className={`w-full rounded-2xl bg-[var(--bg-surface)] px-4 py-2.5 text-sm text-[var(--fg-main)] caret-transparent placeholder:text-[var(--fg-muted)] placeholder:opacity-60 border-2 ${error
              ? "border-[#dc2626] focus:border-[#dc2626] focus:shadow-[0_4px_0_#991b1b]"
              : "border-[var(--accent-primary)]/30 focus:border-[var(--accent-primary)] focus:shadow-[0_4px_0_var(--accent-shadow)]"
            } focus:outline-none transition-all duration-150 ${icon ? "pl-10" : ""
            } ${rightSlot ? "pr-11" : ""} ${tabular ? "tabular-nums" : ""} ${className}`}
          {...props}
        />
        {caret.visible && (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, x: caret.left }}
            animate={{ opacity: 1, x: caret.left }}
            transition={{
              opacity: { duration: 0.8 },
              x: caretSpring,
            }}
            className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 h-[1.15em] w-[2.5px] rounded-full bg-[var(--accent-primary)]"
          />
        )}
        {rightSlot && (
          <div className="absolute right-2 flex items-center">{rightSlot}</div>
        )}
      </div>
      {error && (
        <p className="text-[11px] font-medium lowercase text-[#dc2626]">{error}</p>
      )}
    </div>
  );
};

export interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit?: (value: string) => void;
  loading?: boolean;
  rightSlot?: React.ReactNode;
  size?: "sm" | "md";
  ariaLabel?: string;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "search...",
  value = "",
  onChange,
  onSubmit,
  loading = false,
  rightSlot,
  size = "md",
  ariaLabel = "Search",
  className = "",
}) => {
  const { inputRef, mirrorRef, caret, syncCaret } = useAccentCaret("text");

  const sizeClasses =
    size === "sm"
      ? "px-3 py-1.5 gap-2 text-xs sm:text-sm shadow-[0_4px_0_var(--accent-shadow)]"
      : "px-5 py-3 gap-3 text-sm sm:text-base shadow-[0_6px_0_var(--accent-shadow)]";

  const iconSize = size === "sm" ? 16 : 18;

  const content = (
    <div
      className={`flex w-full items-center rounded-full border-2 border-[var(--accent-primary)]/40 bg-[var(--bg-surface)] transition-colors duration-150 focus-within:border-[var(--accent-primary)] ${sizeClasses} ${className}`}
    >
      {onSubmit ? (
        <button
          type="submit"
          aria-label={ariaLabel}
          disabled={loading}
          className="inline-flex shrink-0 items-center justify-center text-[var(--fg-muted)] transition-colors hover:text-[var(--accent-primary)] cursor-pointer disabled:cursor-not-allowed"
        >
          {loading ? (
            <Loader2 size={iconSize} className="animate-spin text-[var(--accent-primary)]" />
          ) : (
            <Search size={iconSize} />
          )}
        </button>
      ) : (
        <span className="inline-flex shrink-0 items-center justify-center text-[var(--accent-primary)] pointer-events-none">
          {loading ? (
            <Loader2 size={iconSize} className="animate-spin" />
          ) : (
            <Search size={iconSize} />
          )}
        </span>
      )}

      <div className="relative flex min-w-0 flex-1 items-center overflow-hidden">
        <span
          ref={mirrorRef}
          aria-hidden="true"
          className="pointer-events-none invisible fixed -top-[9999px] left-0 whitespace-pre"
        />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => {
            onChange?.(e);
            syncCaret();
          }}
          onFocus={syncCaret}
          onBlur={syncCaret}
          onKeyUp={syncCaret}
          onClick={syncCaret}
          onSelect={syncCaret}
          onScroll={syncCaret}
          placeholder={placeholder}
          className="min-w-0 w-full bg-transparent font-medium text-[var(--fg-main)] caret-transparent placeholder:text-[var(--fg-muted)]/70 focus:outline-none"
        />
        {caret.visible && (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, x: caret.left }}
            animate={{ opacity: 1, x: caret.left }}
            transition={{
              opacity: { duration: 0.12 },
              x: caretSpring,
            }}
            className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 h-[1.15em] w-[2.5px] rounded-full bg-[var(--accent-primary)]"
          />
        )}
      </div>

      {rightSlot && <div className="flex shrink-0 items-center">{rightSlot}</div>}
    </div>
  );

  if (onSubmit) {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(value);
        }}
        className="w-full"
      >
        {content}
      </form>
    );
  }

  return content;
};

export const ToggleSwitch: React.FC<{
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}> = ({ checked, onChange, label, disabled = false }) => {
  const [thumbScope, animateThumb] = useAnimate<HTMLSpanElement>();
  const prevCheckedRef = useRef(checked);

  React.useEffect(() => {
    if (prevCheckedRef.current === checked) return;
    prevCheckedRef.current = checked;
    if (thumbScope.current) {
      void animateThumb(
        thumbScope.current,
        {
          scaleX: [1, 1.42, 0.9, 1],
          scaleY: [1, 0.78, 1.06, 1],
        },
        {
          duration: 0.24,
          times: [0, 0.35, 0.72, 1],
          ease: "easeOut",
        }
      );
    }
  }, [checked, animateThumb, thumbScope]);

  return (
    <label
      className={`inline-flex items-center gap-3 select-none ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
        }`}
    >
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={`relative inline-flex h-7 w-13 shrink-0 items-center rounded-full border-2 border-[var(--accent-primary)] px-[2px] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]/50 ${checked
            ? "bg-[var(--accent-primary)]"
            : "bg-[var(--bg-surface)] hover:bg-[var(--bg-canvas)]"
          } ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`}
      >
        <motion.span
          ref={thumbScope}
          initial={false}
          animate={{ x: checked ? 24 : 0 }}
          transition={switchSpring}
          className={`pointer-events-none inline-block h-5 w-5 rounded-full shadow-sm transition-colors duration-150 ${checked ? "bg-white" : "bg-[var(--accent-primary)]"
            }`}
        />
      </button>
      {label && (
        <span className="text-xs font-semibold lowercase text-[var(--fg-main)]">
          {label}
        </span>
      )}
    </label>
  );
};

export const Checkbox: React.FC<{
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}> = ({ checked, onChange, label, disabled = false }) => {
  return (
    <label
      className={`inline-flex items-center gap-2.5 select-none group ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
        }`}
    >
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={`relative flex h-5 w-5 shrink-0 items-center justify-center rounded-lg border-2 border-[var(--accent-primary)] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]/50 ${checked
            ? "bg-[var(--accent-primary)] text-white"
            : "bg-[var(--bg-surface)] group-hover:bg-[var(--bg-canvas)]"
          } ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`}
      >
        <span aria-hidden="true" className="absolute -inset-2" />
        {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
      </button>
      {label && (
        <span className="text-xs font-semibold lowercase text-[var(--fg-main)]">
          {label}
        </span>
      )}
    </label>
  );
};
