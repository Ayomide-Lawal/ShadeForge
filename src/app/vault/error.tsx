"use client";

import { useEffect } from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui";

export default function VaultError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen pb-20">
      <PageContainer>
        <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-20 text-center">
          <h1 className="font-heading text-2xl text-ghost">
            Couldn&rsquo;t load your vault.
          </h1>
          <p className="text-sm text-mist">Refresh to try again.</p>
          <Button variant="primary" onClick={() => reset()}>
            Try again
          </Button>
        </div>
      </PageContainer>
    </main>
  );
}
