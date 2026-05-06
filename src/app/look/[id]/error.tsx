"use client";

import { useEffect } from "react";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui";

export default function LookError({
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
            Couldn&rsquo;t load this look.
          </h1>
          <p className="text-sm text-mist">Try again or browse the feed.</p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button variant="primary" onClick={() => reset()}>
              Try again
            </Button>
            <Link href="/forge">
              <Button variant="secondary">Browse Community</Button>
            </Link>
          </div>
        </div>
      </PageContainer>
    </main>
  );
}
