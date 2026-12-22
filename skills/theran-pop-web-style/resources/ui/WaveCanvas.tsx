'use client';

import React from "react";
import { AnimatePresence, motion } from "motion/react";

export const WaveCanvas: React.FC<{
  visible?: boolean;
  className?: string;
}> = ({ visible = true, className = "" }) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          aria-hidden="true"
          className={`fixed inset-0 pointer-events-none overflow-hidden z-0 ${className}`}
        >
          {/* Wave Layer 1 */}
          <div className="absolute bottom-0 left-0 w-[200%] h-[36vh] max-h-[340px] animate-wave-drift">
            <svg
              viewBox="0 0 2880 320"
              preserveAspectRatio="none"
              className="w-full h-full block"
            >
              <path
                fill="var(--wave-1)"
                d="M0,120 C480,180 960,60 1440,120 C1920,180 2400,60 2880,120 L2880,320 L0,320 Z"
              />
            </svg>
          </div>

          {/* Wave Layer 2 (Reverse Drift) */}
          <div className="absolute bottom-0 left-0 w-[200%] h-[28vh] max-h-[260px] opacity-90 animate-wave-drift-reverse">
            <svg
              viewBox="0 0 2880 320"
              preserveAspectRatio="none"
              className="w-full h-full block"
            >
              <path
                fill="var(--wave-2)"
                d="M0,100 C360,40 1080,160 1440,100 C1800,40 2520,160 2880,100 L2880,320 L0,320 Z"
              />
            </svg>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
