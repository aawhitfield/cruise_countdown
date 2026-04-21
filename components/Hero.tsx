"use client";

import { motion } from "framer-motion";

type HeroProps = {
  percentage: number;
};

export function Hero({ percentage }: HeroProps) {
  const progressValue = Math.round(percentage * 100);

  return (
    <div className="flex flex-col items-center gap-5 text-center">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.38em] text-sunset-200/80">
          Family Cruise Countdown
        </p>
        <h1 className="font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl">
          Every step brings the ship closer.
        </h1>
        <p className="mx-auto max-w-2xl text-sm leading-7 text-ocean-100/82 sm:text-base">
          A quiet view of the journey so far, with the road stretching toward
          the next departure.
        </p>
      </div>

      <div className="relative flex flex-col items-center">
        <motion.div
          className="absolute inset-0 rounded-full bg-gold-300/30 blur-3xl"
          animate={{ opacity: [0.38, 0.7, 0.38], scale: [0.98, 1.04, 0.98] }}
          transition={{ duration: 3.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.div
          key={progressValue}
          initial={{ opacity: 0.72, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative font-display text-7xl font-semibold text-white sm:text-8xl"
        >
          {progressValue}%
        </motion.div>
      </div>
    </div>
  );
}
