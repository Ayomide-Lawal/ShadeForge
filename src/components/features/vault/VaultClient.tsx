"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useQuery } from "convex/react";
import { Archive } from "lucide-react";
import { api } from "../../../../convex/_generated/api";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui";
import { ClassFilter, type VaultFilterValue } from "./ClassFilter";
import { VaultGrid, VaultGridSkeleton } from "./VaultGrid";

export default function VaultClient() {
  const looks = useQuery(api.looks.myVault, {});
  const [filter, setFilter] = useState<VaultFilterValue>("All");

  const filtered = useMemo(() => {
    if (!looks) return null;
    if (filter === "All") return looks;
    return looks.filter((l) => l.guardianClass === filter);
  }, [looks, filter]);

  const isLoading = looks === undefined;
  const totalCount = looks?.length ?? 0;
  const hasLooks = totalCount > 0;

  return (
    <main className="min-h-screen pb-20">
      <PageContainer>
        <header className="pt-12">
          <div className="flex items-baseline justify-between gap-4">
            <h1 className="font-heading text-3xl text-ghost sm:text-4xl">
              Your Vault
            </h1>
            {!isLoading ? (
              <span className="text-sm text-mist">
                {totalCount} {totalCount === 1 ? "look" : "looks"}
              </span>
            ) : null}
          </div>

          {hasLooks ? (
            <div className="mt-6">
              <ClassFilter value={filter} onChange={setFilter} />
            </div>
          ) : null}
        </header>

        <section className="mt-10">
          {isLoading ? <VaultGridSkeleton /> : null}

          {!isLoading && !hasLooks ? <EmptyVault /> : null}

          {!isLoading && hasLooks && filtered && filtered.length === 0 ? (
            <EmptyFilter />
          ) : null}

          {!isLoading && filtered && filtered.length > 0 ? (
            <VaultGrid looks={filtered} />
          ) : null}
        </section>
      </PageContainer>
    </main>
  );
}

function EmptyVault() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-12 text-center">
      <Archive size={48} className="text-fade" aria-hidden />
      <p className="font-heading text-xl text-ghost">
        Your vault is empty &mdash; for now.
      </p>
      <Link href="/">
        <Button variant="primary">Forge Your First Look</Button>
      </Link>
    </div>
  );
}

function EmptyFilter() {
  return (
    <p className="py-12 text-center text-mist">
      No looks for this class yet.
    </p>
  );
}
