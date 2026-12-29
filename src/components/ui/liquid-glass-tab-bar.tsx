"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { History, Calendar, Radio } from "lucide-react";

export interface LiquidGlassTabBarProps {
  /** Labels for the three tabs. */
  labels?: [string, string, string];
  /** Tab selected on mount (0-2). */
  defaultIndex?: number;
  /** Called when a tab is clicked. */
  onChange?: (index: number) => void;
  className?: string;
}

const ICONS = [History, Calendar, Radio] as const;

export function LiquidGlassTabBar({
  labels = ["Past", "Future", "Ongoing"],
  defaultIndex = 1,
  onChange,
  className = "",
}: LiquidGlassTabBarProps) {
  const [selected, setSelected] = useState(
    Math.max(0, Math.min(2, defaultIndex))
  );

  const handleSelect = (index: number) => {
    setSelected(index);
    onChange?.(index);
  };

  return (
    <div
      className={`relative mx-auto w-full max-w-4xl ${className}`}
      role="tablist"
      aria-label="Event categories"
    >
      {/* Outer frosted liquid glass pill */}
      <div
        className="relative grid grid-cols-3 items-center rounded-full border border-white/15 bg-black/40 p-2 sm:p-3 shadow-[0_24px_70px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-2xl dark:bg-black/45 dark:border-white/15 [:root:not(.dark)_&]:bg-white/60 [:root:not(.dark)_&]:border-slate-900/12 [:root:not(.dark)_&]:shadow-[0_20px_55px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.9)]"
      >
        {labels.map((label, idx) => {
          const Icon = ICONS[idx];
          const isActive = selected === idx;

          return (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelect(idx)}
              className="relative z-10 flex flex-col items-center justify-center gap-2 sm:gap-2.5 rounded-full py-6 sm:py-9 px-4 cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-[#f37c7c]/80"
            >
              {/* Sliding liquid glass lens */}
              {isActive && (
                <motion.span
                  layoutId="liquid-glass-active-lens"
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 22,
                    mass: 0.9,
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-y-2.5 sm:-inset-y-3.5 inset-x-0.5 sm:inset-x-1 rounded-[2.25rem] sm:rounded-[3rem] border border-white/35 bg-gradient-to-b from-white/20 via-white/5 to-white/12 shadow-[0_18px_40px_-10px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.7),inset_0_-1px_1px_rgba(255,255,255,0.35),inset_0_0_28px_rgba(243,124,124,0.14)] backdrop-blur-xl [:root:not(.dark)_&]:border-slate-900/15 [:root:not(.dark)_&]:from-white/85 [:root:not(.dark)_&]:via-white/55 [:root:not(.dark)_&]:to-white/75 [:root:not(.dark)_&]:shadow-[0_14px_30px_-10px_rgba(15,23,42,0.18),inset_0_1px_1px_rgba(255,255,255,0.95)]"
                />
              )}

              <motion.span
                animate={{
                  y: isActive ? -3 : 0,
                  scale: isActive ? 1.08 : 1,
                }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="relative z-10 flex flex-col items-center justify-center gap-2 sm:gap-2.5"
              >
                <Icon
                  className={`h-7 w-7 sm:h-9 sm:w-9 transition-all duration-200 ${
                    isActive
                      ? "text-foreground drop-shadow-[0_0_12px_rgba(243,124,124,0.55)]"
                      : "text-foreground/45 hover:text-foreground/75"
                  }`}
                  strokeWidth={2}
                />
                <span
                  className={`text-sm sm:text-xl font-semibold tracking-tight transition-all duration-200 ${
                    isActive ? "text-foreground" : "text-foreground/50"
                  }`}
                >
                  {label}
                </span>
              </motion.span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default LiquidGlassTabBar;
