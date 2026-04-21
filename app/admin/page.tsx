"use client";

import { FormEvent, useEffect, useMemo, useState, useTransition } from "react";

import { GlassCard } from "@/components/GlassCard";
import { PageContainer } from "@/components/PageContainer";
import { Section } from "@/components/Section";
import { fetchProgress, updateProgress } from "@/lib/firebase";
import { ProgressDocument } from "@/lib/types";

type FormState = {
  totalSaved: string;
  goal: string;
  message: string;
};

const DEFAULT_FORM_STATE: FormState = {
  totalSaved: "",
  goal: "",
  message: "",
};

export default function AdminPage() {
  const expectedPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD ?? "";
  const isPasswordConfigured = Boolean(expectedPassword);

  const [passwordInput, setPasswordInput] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [formState, setFormState] = useState<FormState>(DEFAULT_FORM_STATE);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!isUnlocked) {
      return;
    }

    let isMounted = true;

    async function loadProgress() {
      try {
        setLoadError(null);
        const progress = await fetchProgress();

        if (!isMounted) {
          return;
        }

        setFormState({
          totalSaved: String(progress.totalSaved),
          goal: String(progress.goal),
          message: progress.message,
        });
      } catch (error) {
        if (!isMounted) {
          return;
        }

        setLoadError(
          error instanceof Error
            ? error.message
            : "Progress could not be loaded from Firestore.",
        );
      }
    }

    loadProgress();

    return () => {
      isMounted = false;
    };
  }, [isUnlocked]);

  const canSubmit = useMemo(() => {
    return Number(formState.goal) > 0 && Number(formState.totalSaved) >= 0;
  }, [formState.goal, formState.totalSaved]);

  function unlock() {
    if (!isPasswordConfigured) {
      setStatusMessage("Set NEXT_PUBLIC_ADMIN_PASSWORD to enable the gate.");
      return;
    }

    if (passwordInput === expectedPassword) {
      setIsUnlocked(true);
      setStatusMessage(null);
      return;
    }

    setStatusMessage("Password did not match.");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatusMessage(null);

    if (!canSubmit) {
      setStatusMessage("Enter a valid goal and saved amount before updating.");
      return;
    }

    const payload: ProgressDocument = {
      totalSaved: Number(formState.totalSaved),
      goal: Number(formState.goal),
      message: formState.message.trim(),
      lastUpdated: new Date().toISOString(),
    };

    startTransition(async () => {
      try {
        await updateProgress(payload);
        setStatusMessage("Progress updated.");
      } catch (error) {
        setStatusMessage(
          error instanceof Error
            ? error.message
            : "Progress could not be updated.",
        );
      }
    });
  }

  return (
    <main className="flex-1 pb-12 pt-10 sm:pb-16 sm:pt-14">
      <PageContainer className="max-w-2xl">
        <Section className="pt-4">
          <GlassCard className="space-y-6">
            <div className="space-y-3 text-center sm:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sunset-200/80">
                Admin
              </p>
              <h1 className="font-display text-5xl font-semibold text-white">
                Update cruise progress
              </h1>
              <p className="text-sm leading-7 text-ocean-100/72">
                This page updates the private savings data in Firestore. The
                public page still shows percentage only.
              </p>
            </div>

            {!isUnlocked ? (
              <div className="space-y-4">
                <label className="block space-y-2">
                  <span className="text-sm font-medium text-ocean-50">Password</span>
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(event) => setPasswordInput(event.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white outline-none transition focus:border-gold-200/45"
                    placeholder="Enter admin password"
                  />
                </label>
                <button
                  type="button"
                  onClick={unlock}
                  className="w-full rounded-2xl bg-gold-300/90 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-gold-200"
                >
                  Unlock Admin
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block space-y-2">
                  <span className="text-sm font-medium text-ocean-50">Total Saved</span>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={formState.totalSaved}
                    onChange={(event) =>
                      setFormState((current) => ({
                        ...current,
                        totalSaved: event.target.value,
                      }))
                    }
                    className="w-full rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white outline-none transition focus:border-gold-200/45"
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-sm font-medium text-ocean-50">Goal</span>
                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    value={formState.goal}
                    onChange={(event) =>
                      setFormState((current) => ({
                        ...current,
                        goal: event.target.value,
                      }))
                    }
                    className="w-full rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white outline-none transition focus:border-gold-200/45"
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-sm font-medium text-ocean-50">Message</span>
                  <textarea
                    value={formState.message}
                    onChange={(event) =>
                      setFormState((current) => ({
                        ...current,
                        message: event.target.value,
                      }))
                    }
                    rows={4}
                    className="w-full rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white outline-none transition focus:border-gold-200/45"
                    placeholder="Add a short update for the public page"
                  />
                </label>

                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full rounded-2xl bg-gold-300/90 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-gold-200 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isPending ? "Saving..." : "Save Progress"}
                </button>
              </form>
            )}

            {(statusMessage || loadError) && (
              <p className="text-sm text-ocean-100/72">
                {loadError ?? statusMessage}
              </p>
            )}
          </GlassCard>
        </Section>
      </PageContainer>
    </main>
  );
}
