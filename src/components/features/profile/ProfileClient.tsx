"use client";

import { KeyboardEvent, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { PageContainer } from "@/components/layout/PageContainer";
import { Skeleton, useToast } from "@/components/ui";
import { LookCard } from "@/components/features/vault/LookCard";
import { cn } from "@/lib/utils";

const BIO_MAX = 160;

export default function ProfileClient() {
  const stats = useQuery(api.users.myStats, {});
  const updateBio = useMutation(api.users.updateBio);
  const { toast } = useToast();

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [pendingBio, setPendingBio] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (editing) {
      textareaRef.current?.focus();
    }
  }, [editing]);

  const isLoading = stats === undefined;

  const startEdit = useCallback(() => {
    setDraft(pendingBio ?? stats?.user.bio ?? "");
    setEditing(true);
  }, [stats, pendingBio]);

  const cancelEdit = useCallback(() => {
    setEditing(false);
  }, []);

  const commitEdit = useCallback(async () => {
    const trimmed = draft.trim();
    if (trimmed.length > BIO_MAX) return;
    setPendingBio(trimmed);
    setEditing(false);
    setBusy(true);
    try {
      await updateBio({ bio: trimmed });
      toast("Profile saved.", "success");
    } catch {
      setPendingBio(null);
      toast("Couldn't save bio. Try again.", "error");
    } finally {
      setBusy(false);
    }
  }, [draft, updateBio, toast]);

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      cancelEdit();
    }
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      void commitEdit();
    }
  };

  if (isLoading) {
    return (
      <main className="min-h-screen pb-20">
        <PageContainer>
          <div className="mx-auto mt-12 max-w-md space-y-4">
            <Skeleton className="h-24 w-24 rounded-pill" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </PageContainer>
      </main>
    );
  }

  if (!stats) {
    return (
      <main className="min-h-screen pb-20">
        <PageContainer>
          <div className="mx-auto mt-20 max-w-md text-center">
            <p className="text-mist">Sign in to see your profile.</p>
          </div>
        </PageContainer>
      </main>
    );
  }

  const bioToShow = pendingBio ?? stats.user.bio ?? null;

  return (
    <main className="min-h-screen pb-20">
      <PageContainer>
        <section className="mx-auto mt-12 max-w-xl">
          <div className="flex items-center gap-4">
            {stats.user.avatarUrl ? (
              <Image
                src={stats.user.avatarUrl}
                alt={stats.user.username}
                width={80}
                height={80}
                className="rounded-pill border border-edge"
                unoptimized
              />
            ) : (
              <div
                aria-hidden
                className="h-20 w-20 rounded-pill border border-edge bg-lift"
              />
            )}
            <div>
              <h1 className="font-heading text-2xl text-ghost">
                @{stats.user.username}
              </h1>
              <p className="mt-1 text-sm text-fade">
                Joined{" "}
                {new Date(stats.user.createdAt).toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>

          <div className="mt-6">
            {editing ? (
              <div>
                <textarea
                  ref={textareaRef}
                  value={draft}
                  onChange={(e) =>
                    setDraft(e.target.value.slice(0, BIO_MAX))
                  }
                  onKeyDown={onKeyDown}
                  rows={3}
                  aria-label="Bio"
                  className={cn(
                    "w-full rounded-button border border-edge bg-lift px-3 py-2 text-sm text-ghost",
                    "focus:border-forge focus:outline-none",
                  )}
                  placeholder="Tell us about your aesthetic."
                />
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-mono text-xs text-mist">
                    {draft.length} / {BIO_MAX}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="rounded-button border border-edge bg-lift px-3 py-1.5 text-sm text-mist hover:text-ghost focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => void commitEdit()}
                      disabled={busy || draft.length > BIO_MAX}
                      className="rounded-button bg-forge px-3 py-1.5 text-sm font-medium text-white transition-colors duration-fast hover:bg-ember disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge"
                    >
                      Save
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between gap-4">
                <p className="flex-1 text-sm text-mist">
                  {bioToShow ?? (
                    <span className="text-fade">
                      No bio yet. Tell us about your aesthetic.
                    </span>
                  )}
                </p>
                <button
                  type="button"
                  onClick={startEdit}
                  className="text-xs text-forge underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge"
                >
                  Edit
                </button>
              </div>
            )}
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4">
            <Stat label="Looks in vault" value={stats.lookCount} />
            <Stat label="Shared publicly" value={stats.publicLookCount} />
          </dl>

          <p className="mt-4 text-xs text-fade">
            Public profile pages coming soon.
          </p>
        </section>

        {stats.recentLooks.length > 0 ? (
          <section className="mx-auto mt-16 max-w-5xl">
            <div className="flex items-baseline justify-between">
              <h2 className="font-heading text-xl text-ghost">
                Recent looks
              </h2>
              <Link
                href="/vault"
                className="text-sm text-mist underline-offset-2 hover:text-ghost hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge"
              >
                View vault
              </Link>
            </div>
            <ul
              className="mt-6 grid list-none gap-6"
              style={{
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              }}
            >
              {stats.recentLooks.map((look) => (
                <li key={look._id}>
                  <LookCard look={look} />
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <section className="mx-auto mt-16 max-w-md text-center">
            <p className="text-sm text-mist">
              No looks yet.{" "}
              <Link href="/" className="text-forge underline-offset-2 hover:underline">
                Forge your first one
              </Link>
              .
            </p>
          </section>
        )}
      </PageContainer>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-card border border-edge bg-deep p-4">
      <dt className="text-xs uppercase tracking-wide text-fade">{label}</dt>
      <dd className="mt-1 font-heading text-2xl text-ghost">{value}</dd>
    </div>
  );
}
