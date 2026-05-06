"use client";

import Link from "next/link";
import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import type { Id } from "../../../../convex/_generated/dataModel";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button, Skeleton } from "@/components/ui";
import { LookDetail } from "./LookDetail";

type LookPageClientProps = {
  id: string;
};

export default function LookPageClient({ id }: LookPageClientProps) {
  const look = useQuery(api.looks.getById, { id: id as Id<"looks"> });

  return (
    <main className="min-h-screen pb-20">
      <PageContainer>
        <div className="pt-12">
          {look === undefined ? <LookDetailSkeleton /> : null}
          {look === null ? <LookNotFound /> : null}
          {look ? <LookDetail look={look} /> : null}
        </div>
      </PageContainer>
    </main>
  );
}

function LookNotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-20 text-center">
      <h1 className="font-heading text-2xl text-ghost">
        This look doesn&rsquo;t exist.
      </h1>
      <p className="text-sm text-mist">
        It may have been deleted or made private.
      </p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Link href="/forge">
          <Button variant="primary">Browse Community</Button>
        </Link>
        <Link href="/">
          <Button variant="secondary">Forge a New Look</Button>
        </Link>
      </div>
    </div>
  );
}

function LookDetailSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
      <div>
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="mt-3 h-4 w-1/3" />
        <div className="mt-6 flex gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-6 w-6 rounded-pill" />
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex gap-4">
              <Skeleton className="h-16 w-16 rounded-image" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-1/4" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>
          ))}
        </div>
        <Skeleton className="mt-8 h-16 w-full" />
      </div>
      <aside className="flex flex-col gap-3">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </aside>
    </div>
  );
}
