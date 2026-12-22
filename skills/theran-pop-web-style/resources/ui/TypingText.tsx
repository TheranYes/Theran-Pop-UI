'use client';

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const cursorSpring = { type: "spring" as const, stiffness: 580, damping: 34 };

export type TypingTextProps = {
  phrases: string[];
  typeSpeedMs?: number;
  deleteSpeedMs?: number;
  holdMs?: number;
  layoutId?: string;
  className?: string;
};

export const TypingText: React.FC<TypingTextProps> = ({
  phrases,
  typeSpeedMs = 68,
  deleteSpeedMs = 36,
  holdMs = 1500,
  layoutId = "typingTextCaret",
  className = "",
}) => {
  const safePhrases = phrases.length > 0 ? phrases : [""];
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentPhrase = safePhrases[phraseIndex % safePhrases.length];

  useEffect(() => {
    if (!isDeleting && charCount < currentPhrase.length) {
      const timer = setTimeout(() => {
        setCharCount((c) => c + 1);
      }, typeSpeedMs);
      return () => clearTimeout(timer);
    }

    if (!isDeleting && charCount === currentPhrase.length) {
      if (safePhrases.length === 1) return;
      const timer = setTimeout(() => {
        setIsDeleting(true);
      }, holdMs);
      return () => clearTimeout(timer);
    }

    if (isDeleting && charCount > 0) {
      const timer = setTimeout(() => {
        setCharCount((c) => c - 1);
      }, deleteSpeedMs);
      return () => clearTimeout(timer);
    }

    if (isDeleting && charCount === 0) {
      const timer = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((idx) => (idx + 1) % safePhrases.length);
      }, 140);
      return () => clearTimeout(timer);
    }
  }, [
    charCount,
    currentPhrase.length,
    deleteSpeedMs,
    holdMs,
    isDeleting,
    safePhrases.length,
    typeSpeedMs,
  ]);

  const visibleChars = currentPhrase.slice(0, charCount).split("");

  return (
    <span className={`inline-flex items-center flex-wrap ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        {visibleChars.map((ch, i) => (
          <motion.span
            key={`${phraseIndex}-${i}`}
            initial={{ opacity: 0, y: 2 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className="inline-block whitespace-pre"
          >
            {ch}
          </motion.span>
        ))}
      </AnimatePresence>

      <motion.span
        layoutId={layoutId}
        transition={cursorSpring}
        aria-hidden="true"
        className="ml-0.5 inline-block h-[1.1em] w-[2.5px] rounded-full bg-[var(--accent-primary)]"
      />
    </span>
  );
};
