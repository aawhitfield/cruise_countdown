"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

import { DESTINATION_MILESTONES } from "@/lib/milestones";
import { clamp, cn } from "@/lib/utils";

const SCENE_MILESTONE_POSITIONS = [
  "left-[26%]",
  "left-[44%]",
  "left-[62%]",
] as const;
const CAR_START_POSITION = 8;
const CAR_END_POSITION = 80;

type JourneySceneProps = {
  percentage: number;
};

export function JourneyScene({ percentage }: JourneySceneProps) {
  const boundedPercentage = clamp(percentage, 0, 1);
  const carPosition = CAR_START_POSITION + (CAR_END_POSITION - CAR_START_POSITION) * boundedPercentage;
  const unlockedCount = DESTINATION_MILESTONES.filter(
    (milestone) => boundedPercentage >= milestone.value,
  ).length;
  const previousUnlockedCount = useRef(unlockedCount);
  const [celebrationIndex, setCelebrationIndex] = useState<number | null>(null);

  useEffect(() => {
    if (unlockedCount > previousUnlockedCount.current) {
      const latestUnlockedIndex = DESTINATION_MILESTONES.findLastIndex(
        (milestone) => boundedPercentage >= milestone.value,
      );
      const frameId = window.requestAnimationFrame(() => {
        setCelebrationIndex(latestUnlockedIndex);
      });
      const timeoutId = window.setTimeout(() => setCelebrationIndex(null), 1800);
      previousUnlockedCount.current = unlockedCount;

      return () => {
        window.cancelAnimationFrame(frameId);
        window.clearTimeout(timeoutId);
      };
    }

    previousUnlockedCount.current = unlockedCount;
  }, [boundedPercentage, unlockedCount]);

  return (
    <div className="relative h-[18rem] overflow-hidden rounded-[2rem] border border-white/12 bg-gradient-to-b from-sky-200/18 via-ocean-500/18 to-ocean-800/45 shadow-[var(--shadow-glass)] sm:h-[22rem]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,234,214,0.75),transparent_28%),linear-gradient(180deg,rgba(158,208,231,0.35)_0%,rgba(68,128,171,0.2)_34%,rgba(12,38,69,0.12)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[48%] bg-[linear-gradient(180deg,rgba(24,76,111,0.22)_0%,rgba(7,28,52,0.65)_100%)]" />

      <motion.div
        className="absolute right-[-2%] top-[18%] h-24 w-44 sm:right-[-1%] sm:top-[15%] sm:h-[8.5rem] sm:w-60"
        animate={{ y: [0, -5, 0], rotate: [0, -1, 0] }}
        transition={{ duration: 4.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        <div className="absolute bottom-1 left-1/2 h-5 w-24 -translate-x-1/2 rounded-full bg-ocean-800/22 blur-xl sm:w-32" />
        <Image
          src="/images/cruiseship-v2.png"
          alt="Cruise ship approaching the destination"
          fill
          priority
          className="object-contain drop-shadow-[0_18px_32px_rgba(7,18,34,0.28)]"
          sizes="(max-width: 640px) 12rem, 16rem"
        />
      </motion.div>

      <div className="absolute bottom-[26%] left-[-6%] h-20 w-[112%] rounded-[50%] bg-[linear-gradient(180deg,rgba(74,85,96,0.9)_0%,rgba(36,42,51,0.95)_100%)]" />
      <div className="absolute bottom-[31%] left-0 h-px w-full bg-white/20" />
      <div className="absolute bottom-[34%] left-[8%] h-1 w-[84%] rounded-full bg-[repeating-linear-gradient(90deg,rgba(255,229,188,0.78)_0_18px,transparent_18px_34px)] opacity-75" />

      {DESTINATION_MILESTONES.map((milestone, index) => {
        const unlocked = boundedPercentage >= milestone.value;

        return (
          <div
            key={milestone.value}
            className={cn(
              "absolute bottom-[38%] -translate-x-1/2",
              SCENE_MILESTONE_POSITIONS[index],
            )}
          >
            <motion.div
              className={cn(
                "absolute bottom-12 left-1/2 h-12 w-12 -translate-x-1/2 overflow-hidden rounded-full border shadow-[0_8px_20px_rgba(7,18,34,0.28)]",
                unlocked
                  ? "border-gold-200/80 opacity-100"
                  : "border-white/10 opacity-45 grayscale",
              )}
              animate={
                unlocked
                  ? {
                      y: [0, -3, 0],
                      boxShadow: [
                        "0 8px 20px rgba(7,18,34,0.2)",
                        "0 8px 26px rgba(247,221,174,0.24)",
                        "0 8px 20px rgba(7,18,34,0.2)",
                      ],
                    }
                  : {}
              }
              transition={{ duration: 2.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            >
              <Image
                src={milestone.imageSrc}
                alt={milestone.title}
                fill
                className="object-cover"
                sizes="48px"
              />
            </motion.div>
            <div
              className={cn(
                "mx-auto h-9 w-px",
                unlocked ? "bg-gold-300/80" : "bg-white/20",
              )}
            />
            <motion.div
              className={cn(
                "mt-1 flex h-8 w-8 items-center justify-center rounded-full border text-[0.65rem] font-semibold",
                unlocked
                  ? "border-gold-200/80 bg-gold-300/20 text-gold-200 shadow-[0_0_20px_rgba(247,221,174,0.32)]"
                  : "border-white/12 bg-white/8 text-ocean-100/55",
              )}
              animate={unlocked ? { boxShadow: ["0 0 0 rgba(247,221,174,0.16)", "0 0 20px rgba(247,221,174,0.34)", "0 0 0 rgba(247,221,174,0.16)"] } : {}}
              transition={{ duration: 2.6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            >
              {milestone.shortLabel}
            </motion.div>
          </div>
        );
      })}

      <motion.div
        className="absolute bottom-[31%] z-10"
        animate={{
          left: `${carPosition}%`,
          y: [0, -2, 0],
        }}
        transition={{
          left: { duration: 0.12, ease: "linear" },
          y: { duration: 2.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
        }}
      >
        <div className="relative h-16 w-28 sm:h-20 sm:w-36">
          <div className="absolute bottom-1 left-1/2 h-4 w-20 -translate-x-1/2 rounded-full bg-ocean-800/40 blur-md sm:w-24" />
          <Image
            src="/images/car.png"
            alt="Family car traveling toward the cruise"
            fill
            priority
            className="object-contain drop-shadow-[0_12px_20px_rgba(7,18,34,0.34)]"
            sizes="(max-width: 640px) 7rem, 9rem"
          />
        </div>
      </motion.div>

      <AnimatePresence>
        {celebrationIndex !== null && (
          <div
            className={cn(
              "pointer-events-none absolute bottom-[58%] -translate-x-1/2",
              SCENE_MILESTONE_POSITIONS[celebrationIndex],
            )}
          >
            {Array.from({ length: 12 }).map((_, index) => (
              <motion.span
                key={`${celebrationIndex}-${index}`}
                className={cn(
                  "absolute left-0 top-0 h-2 w-2 rounded-full",
                  index % 3 === 0
                    ? "bg-gold-200/90"
                    : index % 3 === 1
                      ? "bg-sunset-200/90"
                      : "bg-white/90",
                )}
                initial={{ opacity: 0, scale: 0.4, x: 0, y: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0.4, 1, 0.6],
                  x: Math.cos((index / 12) * Math.PI * 2) * 34,
                  y: Math.sin((index / 12) * Math.PI * 2) * 28 - 18,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.15, ease: "easeOut", delay: index * 0.02 }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-0 h-[28%] bg-[linear-gradient(180deg,rgba(11,24,42,0)_0%,rgba(6,14,26,0.65)_100%)]" />
    </div>
  );
}
