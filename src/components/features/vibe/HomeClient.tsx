"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useAction, useMutation } from "convex/react";
import { useClerk, useUser } from "@clerk/nextjs";
import { api } from "../../../../convex/_generated/api";
import { PageContainer } from "@/components/layout/PageContainer";
import { VibeInput } from "@/components/features/vibe/VibeInput";
import { ClassSelector } from "@/components/features/vibe/ClassSelector";
import {
  RecommendationCard,
  RecommendationCardSkeleton,
} from "@/components/features/vibe/RecommendationCard";
import { Button, useToast } from "@/components/ui";
import { Hero } from "@/components/features/landing/Hero";
import { ValueProps } from "@/components/features/landing/ValueProps";
import { HowItWorks } from "@/components/features/landing/HowItWorks";
import { trackEvent } from "@/lib/analytics";
import type { GuardianClass, RecommendationResult } from "@/lib/types";

const ACTION_TIMEOUT_MS = 12_000;

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("AI_TIMEOUT")), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      },
    );
  });
}

function classifyError(err: unknown): string {
  const message = err instanceof Error ? err.message : String(err);
  if (message === "AI_TIMEOUT" || /timeout/i.test(message)) {
    return "Taking too long. Try again.";
  }
  if (/come back in an hour|rate limit/i.test(message)) {
    return "You've generated a lot of looks! Come back in an hour.";
  }
  if (/manifest is not yet populated/i.test(message)) {
    return "The Bungie manifest hasn't been cached yet. Trigger manifest.fetchAndCache from the Convex dashboard, then try again.";
  }
  return "Our style AI is taking a break. Try again in a moment.";
}

export default function HomeClient() {
  const generate = useAction(api.recommendations.generate);
  const saveLook = useMutation(api.looks.save);
  const { isSignedIn } = useUser();
  const clerk = useClerk();
  const { toast } = useToast();

  const [vibeInput, setVibeInput] = useState("");
  const [guardianClass, setGuardianClass] = useState<GuardianClass | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [recommendation, setRecommendation] =
    useState<RecommendationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const resultRef = useRef<HTMLDivElement>(null);
  const vibeRef = useRef<HTMLDivElement>(null);

  const scrollToVibe = useCallback(() => {
    vibeRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const canGenerate =
    vibeInput.trim().length > 0 && guardianClass !== null && !isLoading;

  const handleGenerate = useCallback(async () => {
    if (!canGenerate || !guardianClass) return;
    setIsLoading(true);
    setError(null);
    setRecommendation(null);
    try {
      const result = await withTimeout(
        generate({ vibePrompt: vibeInput.trim(), guardianClass }),
        ACTION_TIMEOUT_MS,
      );
      setRecommendation(result as RecommendationResult);
      trackEvent("recommendation_generated", { guardianClass });
    } catch (err) {
      setError(classifyError(err));
    } finally {
      setIsLoading(false);
    }
  }, [canGenerate, generate, guardianClass, vibeInput]);

  useEffect(() => {
    if (recommendation && resultRef.current) {
      resultRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [recommendation]);

  const handleSave = useCallback(async () => {
    if (!recommendation || !guardianClass) return;

    // Unauthenticated → open Clerk sign-in modal. Recommendation stays in
    // state, so the user can click Save again after signing in.
    if (!isSignedIn) {
      clerk.openSignIn?.();
      return;
    }

    setIsSaving(true);
    try {
      await saveLook({
        name: recommendation.lookName,
        guardianClass,
        vibePrompt: vibeInput.trim(),
        styleRationale: recommendation.styleRationale,
        colorPalette: recommendation.colorPalette,
        armorSlots: recommendation.armorSlots,
      });
      trackEvent("look_saved", { guardianClass });
      toast(
        <span>
          Saved. {recommendation.lookName} is yours now.{" "}
          <Link
            href="/vault"
            className="underline underline-offset-2 hover:text-ember"
          >
            View in Vault
          </Link>
        </span>,
        "success",
      );
    } catch {
      toast("Save failed. Try again.", "error");
    } finally {
      setIsSaving(false);
    }
  }, [recommendation, guardianClass, vibeInput, isSignedIn, clerk, saveLook, toast]);

  return (
    <main className="min-h-screen pb-20">
      <PageContainer>
        <Hero onScrollToVibe={scrollToVibe} />

        <section
          ref={vibeRef}
          className="mx-auto mt-24 flex max-w-2xl flex-col items-stretch scroll-mt-24"
        >
          <header className="mb-10 text-center">
            <h2 className="font-heading text-3xl text-ghost sm:text-4xl">
              What&rsquo;s your Guardian&rsquo;s vibe?
            </h2>
            <p className="mt-2 text-mist">
              Describe an aesthetic. Pick a class. Forge a look.
            </p>
          </header>

          <VibeInput
            value={vibeInput}
            onChange={setVibeInput}
            disabled={isLoading}
            onSubmitShortcut={handleGenerate}
          />

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <ClassSelector
              value={guardianClass}
              onChange={setGuardianClass}
              disabled={isLoading}
            />
            <Button
              variant="primary"
              onClick={handleGenerate}
              disabled={!canGenerate}
            >
              {isLoading ? "Forging…" : "Generate"}
            </Button>
          </div>

          {error ? (
            <div
              role="alert"
              className="mt-8 rounded-card border border-crimson/40 bg-crimson/10 p-4 text-sm text-crimson"
            >
              <p>{error}</p>
              <button
                type="button"
                onClick={handleGenerate}
                disabled={isLoading || !guardianClass || !vibeInput.trim()}
                className="mt-2 text-xs underline underline-offset-2 hover:text-ember disabled:opacity-50"
              >
                Retry
              </button>
            </div>
          ) : null}

          <div
            ref={resultRef}
            aria-live="polite"
            aria-atomic="true"
            className="mt-10 scroll-mt-24"
          >
            {isLoading ? <RecommendationCardSkeleton /> : null}
            {recommendation && guardianClass && !isLoading ? (
              <RecommendationCard
                recommendation={recommendation}
                guardianClass={guardianClass}
                isSaving={isSaving}
                onSave={handleSave}
                onTryAgain={handleGenerate}
              />
            ) : null}
          </div>
        </section>

        <ValueProps />
        <HowItWorks />
      </PageContainer>
    </main>
  );
}
