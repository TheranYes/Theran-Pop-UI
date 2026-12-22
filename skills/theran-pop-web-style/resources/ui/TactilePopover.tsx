'use client';

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const popoverSpring = {
  type: "spring" as const,
  stiffness: 520,
  damping: 32,
  mass: 0.7,
};

export type TactilePopoverProps = {
  trigger:
    | React.ReactNode
    | ((state: { isOpen: boolean; toggle: () => void }) => React.ReactNode);
  children: React.ReactNode | ((helpers: { close: () => void }) => React.ReactNode);
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  align?: "left" | "center" | "right";
  side?: "top" | "bottom";
  panelClassName?: string;
  className?: string;
};

export const TactilePopover: React.FC<TactilePopoverProps> = ({
  trigger,
  children,
  open: controlledOpen,
  onOpenChange,
  align = "right",
  side = "bottom",
  panelClassName = "",
  className = "",
}) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  const toggle = useCallback(() => setOpen(!isOpen), [isOpen, setOpen]);
  const close = useCallback(() => setOpen(false), [setOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, setOpen]);

  const alignClasses = {
    left: "left-0",
    center: "left-1/2 -translate-x-1/2",
    right: "right-0",
  }[align];

  const sideClasses = side === "top" ? "bottom-full mb-3" : "top-full mt-3";
  const initialY = side === "top" ? 6 : -6;
  const transformOrigin = `${side === "top" ? "bottom" : "top"} ${align}`;

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      {typeof trigger === "function" ? (
        trigger({ isOpen, toggle })
      ) : (
        <div onClick={toggle} className="inline-flex">
          {trigger}
        </div>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: initialY }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: initialY }}
            transition={popoverSpring}
            style={{ transformOrigin }}
            className={`absolute z-50 overflow-hidden rounded-3xl border-2 border-[var(--accent-primary)] bg-[var(--bg-canvas)] p-2.5 shadow-[0_8px_0_var(--accent-shadow)] backdrop-blur-md ${sideClasses} ${alignClasses} ${panelClassName}`}
          >
            {typeof children === "function" ? children({ close }) : children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
