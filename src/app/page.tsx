import { PageContainer } from "@/components/layout/PageContainer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <PageContainer>
        <h1 className="font-heading text-2xl text-ghost">Shadeforge</h1>
        <p className="mt-2 text-mist">
          Foundation in place. Phase 1 wires up the AI vibe engine.
        </p>
      </PageContainer>
    </main>
  );
}
