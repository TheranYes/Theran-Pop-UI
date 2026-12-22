'use client';

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";

type OriginRect = {
  left: number;
  top: number;
  width: number;
  height: number;
};

let lastInteractionOrigin: OriginRect | null = null;

if (typeof window !== "undefined") {
  window.addEventListener(
    "pointerdown",
    (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const triggerEl = target?.closest("button, a, [role='button']") as HTMLElement | null;
      if (triggerEl) {
        const rect = triggerEl.getBoundingClientRect();
        lastInteractionOrigin = {
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        };
      } else {
        lastInteractionOrigin = {
          left: e.clientX - 16,
          top: e.clientY - 12,
          width: 32,
          height: 24,
        };
      }
    },
    { capture: true, passive: true }
  );
}

const clamp = (val: number, min: number, max: number) =>
  Math.min(max, Math.max(min, val));

type SpawnGeometry = {
  dx: number;
  dy: number;
  startScaleX: number;
  startScaleY: number;
  durationX: number;
  durationY: number;
};

function computeSpawnGeometry(explicitOrigin?: OriginRect | DOMRect | null): SpawnGeometry {
  if (typeof window === "undefined") {
    return {
      dx: 0,
      dy: 0,
      startScaleX: 0.2,
      startScaleY: 0.14,
      durationX: 0.26,
      durationY: 0.18,
    };
  }

  const origin = explicitOrigin ?? lastInteractionOrigin;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const cx = vw / 2;
  const cy = vh / 2;

  const targetW = Math.min(512, vw - 32);
  const targetH = Math.min(340, vh * 0.72);

  if (!origin) {
    return {
      dx: 0,
      dy: 16,
      startScaleX: 0.22,
      startScaleY: 0.14,
      durationX: 0.26,
      durationY: 0.18,
    };
  }

  const bx = origin.left + origin.width / 2;
  const by = origin.top + origin.height / 2;
  const dx = bx - cx;
  const dy = by - cy;

  const distX = Math.abs(dx);
  const distY = Math.abs(dy);

  // Shorter axis distance finishes earlier; tie defaults to vertical finishing earlier
  const yFinishesFirst = distY <= distX;
  const fastDuration = 0.17;
  const slowDuration = 0.27;

  return {
    dx,
    dy,
    startScaleX: clamp(origin.width / targetW, 0.12, 0.42),
    startScaleY: clamp(origin.height / targetH, 0.08, 0.28),
    durationX: yFinishesFirst ? slowDuration : fastDuration,
    durationY: yFinishesFirst ? fastDuration : slowDuration,
  };
}

const ModalContent: React.FC<{
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidthClassName: string;
  originRect?: OriginRect | DOMRect | null;
}> = ({ onClose, title, children, maxWidthClassName, originRect }) => {
  const [spawn] = useState<SpawnGeometry>(() => computeSpawnGeometry(originRect));

  const morphEase = [0.22, 1, 0.36, 1] as const;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.16, ease: "easeOut" } }}
      transition={{ duration: 0.16 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <motion.div
        initial={{
          opacity: 0.5,
          x: spawn.dx,
          y: spawn.dy,
          scaleX: spawn.startScaleX,
          scaleY: spawn.startScaleY,
        }}
        animate={{
          opacity: 1,
          x: 0,
          y: 0,
          scaleX: 1,
          scaleY: 1,
          transition: {
            opacity: { duration: 0.14, ease: "easeOut" },
            x: { duration: spawn.durationX, ease: morphEase },
            scaleX: { duration: spawn.durationX, ease: morphEase },
            y: { duration: spawn.durationY, ease: morphEase },
            scaleY: { duration: spawn.durationY, ease: morphEase },
          },
        }}
        exit={{
          opacity: 0,
          transition: { duration: 0.16, ease: "easeOut" },
        }}
        className={`w-full ${maxWidthClassName} overflow-hidden rounded-3xl border-3 border-[var(--accent-primary)] bg-[var(--bg-canvas)] shadow-[0_10px_0_var(--accent-shadow)]`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between bg-[var(--accent-primary)] px-6 py-4 text-white">
          <h3 className="text-lg font-semibold lowercase tracking-tight">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="close modal"
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/20 active:scale-95 transition-colors duration-150 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-6 text-[var(--fg-main)] max-h-[75vh] overflow-y-auto">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
};

export const TactileModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidthClassName?: string;
  originRect?: OriginRect | DOMRect | null;
}> = ({
  isOpen,
  onClose,
  title,
  children,
  maxWidthClassName = "max-w-lg",
  originRect,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <ModalContent
          onClose={onClose}
          title={title}
          maxWidthClassName={maxWidthClassName}
          originRect={originRect}
        >
          {children}
        </ModalContent>
      )}
    </AnimatePresence>
  );
};
