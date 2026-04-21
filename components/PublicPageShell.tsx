"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { Hero } from "@/components/Hero";
import { JourneyScene } from "@/components/JourneyScene";
import { PageContainer } from "@/components/PageContainer";
import { ProgressCards } from "@/components/ProgressCards";
import { Section } from "@/components/Section";
import { Milestones } from "@/components/Milestones";
import { UpdateCard } from "@/components/UpdateCard";
import { CruiseProgress } from "@/lib/types";

type PublicPageShellProps = {
  progress: CruiseProgress;
};

const fadeInUp = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
};

export function PublicPageShell({ progress }: PublicPageShellProps) {
  const [animatedPercentage, setAnimatedPercentage] = useState(0);

  useEffect(() => {
    let frameId = 0;
    const durationMs = 5200;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / durationMs, 1);
      const eased = 1 - (1 - t) ** 3;

      setAnimatedPercentage(progress.percentage * eased);

      if (t < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [progress.percentage]);

  return (
    <main className="flex-1 pb-12 pt-10 sm:pb-16 sm:pt-14">
      <PageContainer className="gap-5 sm:gap-6 lg:gap-8">
        <Section
          as={motion.section}
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="pt-2 sm:pt-4"
        >
          <Hero percentage={animatedPercentage} />
        </Section>
        <Section
          as={motion.section}
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
        >
          <JourneyScene percentage={animatedPercentage} />
        </Section>
        <Section
          as={motion.section}
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          transition={{ duration: 0.55, delay: 0.18, ease: "easeOut" }}
          className="pt-0"
        >
          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="grid gap-4">
              <ProgressCards percentage={animatedPercentage} />
              <Milestones percentage={animatedPercentage} />
            </div>
            <UpdateCard
              lastUpdated={progress.lastUpdated}
              message={progress.message}
            />
          </div>
        </Section>
      </PageContainer>
    </main>
  );
}
