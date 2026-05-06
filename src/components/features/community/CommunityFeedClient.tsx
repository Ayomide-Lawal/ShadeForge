"use client";

import { useState } from "react";
import { usePaginatedQuery } from "convex/react";
import { Users } from "lucide-react";
import { api } from "../../../../convex/_generated/api";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import {
  CommunityLookCard,
  CommunityLookCardSkeleton,
} from "./CommunityLookCard";

const PAGE_SIZE = 20;

type SortOption = "newest" | "popular";

export default function CommunityFeedClient() {
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const { results, status, loadMore } = usePaginatedQuery(
    api.looks.communityFeed,
    { sortBy },
    { initialNumItems: PAGE_SIZE },
  );

  const isInitialLoading = status === "LoadingFirstPage";
  const isEmpty = !isInitialLoading && results.length === 0;

  return (
    <main className="min-h-screen pb-20">
      <PageContainer>
        <header className="pt-12">
          <h1 className="font-heading text-3xl text-ghost sm:text-4xl">
            Community Forge
          </h1>
          <p className="mt-2 text-mist">
            Looks shared by Guardians everywhere.
          </p>
          <div className="mt-6 flex flex-wrap gap-2" role="tablist">
            <SortPill
              value="newest"
              active={sortBy === "newest"}
              onClick={() => setSortBy("newest")}
              label="Newest"
            />
            <SortPill
              value="popular"
              active={false}
              disabled
              label="Popular (soon)"
            />
          </div>
        </header>

        <section className="mt-10">
          {isInitialLoading ? <SkeletonGrid /> : null}

          {isEmpty ? (
            <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center">
              <Users size={48} className="text-fade" aria-hidden />
              <p className="font-heading text-xl text-ghost">
                Nothing shared yet. Be the first.
              </p>
              <p className="text-sm text-mist">
                Save a look and toggle Share to Community on its detail page.
              </p>
            </div>
          ) : null}

          {!isInitialLoading && results.length > 0 ? (
            <ul
              className="grid list-none gap-6"
              style={{
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              }}
            >
              {results.map((look) => (
                <li key={look._id}>
                  <CommunityLookCard look={look} />
                </li>
              ))}
            </ul>
          ) : null}

          {status === "CanLoadMore" ? (
            <div className="mt-10 flex justify-center">
              <Button
                variant="secondary"
                onClick={() => loadMore(PAGE_SIZE)}
              >
                Load More
              </Button>
            </div>
          ) : null}

          {status === "LoadingMore" ? (
            <div className="mt-10 flex justify-center">
              <p className="text-sm text-mist">Loading more…</p>
            </div>
          ) : null}
        </section>
      </PageContainer>
    </main>
  );
}

function SortPill({
  value,
  active,
  onClick,
  disabled,
  label,
}: {
  value: SortOption;
  active: boolean;
  onClick?: () => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      data-sort={value}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "rounded-pill border px-4 py-1.5 text-sm transition duration-base",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge",
        active
          ? "border-forge bg-forge text-ghost"
          : "border-edge bg-lift text-mist hover:text-ghost",
        disabled && "cursor-not-allowed opacity-50 hover:text-mist",
      )}
    >
      {label}
    </button>
  );
}

function SkeletonGrid() {
  return (
    <ul
      className="grid list-none gap-6"
      style={{
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
      }}
      aria-busy="true"
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <li key={i}>
          <CommunityLookCardSkeleton />
        </li>
      ))}
    </ul>
  );
}
