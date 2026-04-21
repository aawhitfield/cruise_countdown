"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { PublicPageShell } from "@/components/PublicPageShell";
import { PageContainer } from "@/components/PageContainer";
import { Section } from "@/components/Section";
import { GlassCard } from "@/components/GlassCard";
import { fetchProgress } from "@/lib/firebase";
import { toCruiseProgress } from "@/lib/progress";
import { CruiseProgress } from "@/lib/types";

export function CruiseCountdownApp() {
  const [progress, setProgress] = useState<CruiseProgress | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadProgress() {
      try {
        setIsLoading(true);
        setErrorMessage(null);
        const document = await fetchProgress();

        if (!isMounted) {
          return;
        }

        setProgress(toCruiseProgress(document));
      } catch (error) {
        if (!isMounted) {
          return;
        }

        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Progress could not be loaded right now.",
        );
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadProgress();

    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) {
    return (
      <main className="flex-1 pb-12 pt-10 sm:pb-16 sm:pt-14">
        <PageContainer>
          <Section className="pt-8">
            <GlassCard className="flex min-h-[18rem] items-center justify-center">
              <motion.div
                className="flex flex-col items-center gap-4 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="h-12 w-12 animate-spin rounded-full border border-white/15 border-t-gold-200/80" />
                <p className="text-sm text-ocean-100/72">Loading progress…</p>
              </motion.div>
            </GlassCard>
          </Section>
        </PageContainer>
      </main>
    );
  }

  if (errorMessage || !progress) {
    return (
      <main className="flex-1 pb-12 pt-10 sm:pb-16 sm:pt-14">
        <PageContainer>
          <Section className="pt-8">
            <GlassCard className="min-h-[18rem]">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sunset-200/78">
                Unable to Load
              </p>
              <p className="mt-4 font-display text-4xl text-white">
                Progress is temporarily unavailable.
              </p>
              <p className="mt-3 max-w-lg text-sm leading-7 text-ocean-100/72">
                {errorMessage || "Please check the Firebase configuration and try again."}
              </p>
            </GlassCard>
          </Section>
        </PageContainer>
      </main>
    );
  }

  return <PublicPageShell progress={progress} />;
}
