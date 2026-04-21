"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { GlassCard } from "@/components/GlassCard";
import { DESTINATION_MILESTONES } from "@/lib/milestones";
import { clamp, cn } from "@/lib/utils";

type MilestonesProps = {
  percentage: number;
};

export function Milestones({ percentage }: MilestonesProps) {
  const boundedPercentage = clamp(percentage, 0, 1);
  const unlockedCount = DESTINATION_MILESTONES.filter(
    (milestone) => boundedPercentage >= milestone.value,
  ).length;

  return (
    <GlassCard className="overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-20 bg-[radial-gradient(circle_at_top,rgba(247,221,174,0.12),transparent_68%)]" />
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ocean-100/65">
            Destinations
          </p>
          <p className="mt-2 text-sm text-ocean-100/72">
            Each stop unlocks as the trip gets closer.
          </p>
        </div>
        <div className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-ocean-100/68">
          {unlockedCount}/{DESTINATION_MILESTONES.length} unlocked
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        {DESTINATION_MILESTONES.map((milestone, index) => {
          const unlocked = boundedPercentage >= milestone.value;

          return (
            <motion.div
              key={milestone.value}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.38, ease: "easeOut" }}
              className={cn(
                "relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border px-4 py-3",
                unlocked
                  ? "border-gold-200/35 bg-gold-300/10"
                  : "border-white/10 bg-white/5",
              )}
            >
              {unlocked && (
                <div className="absolute inset-y-0 left-0 w-1 rounded-full bg-gold-200/85" />
              )}
              <div className="flex items-center gap-4">
                <motion.div
                  className={cn(
                    "relative h-16 w-16 overflow-hidden rounded-full border",
                    unlocked
                      ? "border-gold-200/55 shadow-[0_0_32px_rgba(247,221,174,0.16)]"
                      : "border-white/10 grayscale",
                  )}
                  animate={
                    unlocked
                      ? {
                          scale: [1, 1.035, 1],
                          y: [0, -2, 0],
                        }
                      : {}
                  }
                  transition={{
                    duration: 2.8,
                    repeat: unlocked ? Number.POSITIVE_INFINITY : 0,
                    ease: "easeInOut",
                  }}
                >
                  <Image
                    src={milestone.imageSrc}
                    alt={milestone.title}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                  {unlocked && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,245,218,0.22),transparent_58%)]" />
                  )}
                </motion.div>
                <div>
                  <p className="text-sm font-semibold text-white">{milestone.title}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.24em] text-ocean-100/55">
                    {milestone.subtitle}
                  </p>
                  <p className="mt-2 text-xs text-ocean-100/62">
                    Unlocks at {Math.round(milestone.value * 100)}%
                  </p>
                </div>
              </div>
              <motion.span
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]",
                  unlocked
                    ? "bg-gold-300/18 text-gold-200"
                    : "bg-white/6 text-ocean-100/52",
                )}
                animate={
                  unlocked
                    ? {
                        boxShadow: [
                          "0 0 0 rgba(247,221,174,0.14)",
                          "0 0 18px rgba(247,221,174,0.24)",
                          "0 0 0 rgba(247,221,174,0.14)",
                        ],
                      }
                    : {}
                }
                transition={{
                  duration: 2.2,
                  repeat: unlocked ? Number.POSITIVE_INFINITY : 0,
                  ease: "easeInOut",
                }}
              >
                {unlocked ? "Unlocked" : "Locked"}
              </motion.span>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}
