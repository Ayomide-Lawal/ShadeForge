import { Archive, Sparkles, Users } from "lucide-react";
import { Card } from "@/components/ui";

const PROPS = [
  {
    icon: Sparkles,
    title: "From vibe to full look in seconds",
    body: "Describe your aesthetic in plain words. The AI returns a complete armor set and shader recommendations with the reasoning behind every choice.",
  },
  {
    icon: Archive,
    title: "A vault that grows with you",
    body: "Save every look you love. Filter by class. Return before every session knowing exactly what your Guardian wears and why.",
  },
  {
    icon: Users,
    title: "Built on real D2 data",
    body: "Every recommendation pulls from the live Destiny 2 manifest. Real armor. Real shaders. Nothing generic.",
  },
] as const;

export function ValueProps() {
  return (
    <section
      aria-labelledby="value-props-heading"
      className="mx-auto mt-24 max-w-5xl"
    >
      <h2
        id="value-props-heading"
        className="text-center font-heading text-2xl text-ghost sm:text-3xl"
      >
        Why Shadeforge.
      </h2>
      <ul className="mt-10 grid list-none gap-6 sm:grid-cols-3">
        {PROPS.map(({ icon: Icon, title, body }) => (
          <li key={title}>
            <Card className="flex h-full flex-col gap-3">
              <Icon size={24} className="text-forge" aria-hidden />
              <h3 className="font-heading text-lg text-ghost">{title}</h3>
              <p className="text-sm leading-relaxed text-mist">{body}</p>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
