const STEPS = [
  {
    number: "01",
    title: "Describe your vibe",
    body: "Dark void Hunter. Solar exile. Void academic. Plain words, no menus.",
  },
  {
    number: "02",
    title: "Pick a class",
    body: "Hunter, Warlock, or Titan. Class shapes the armor pool.",
  },
  {
    number: "03",
    title: "Forge a look",
    body: "Get a complete look — five armor slots, per-slot shaders, and a name. Save it to your vault.",
  },
] as const;

export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="mx-auto mt-24 max-w-4xl"
    >
      <h2
        id="how-it-works-heading"
        className="text-center font-heading text-2xl text-ghost sm:text-3xl"
      >
        How it works.
      </h2>
      <ol className="mt-10 grid list-none gap-6 sm:grid-cols-3">
        {STEPS.map(({ number, title, body }) => (
          <li
            key={number}
            className="rounded-card border border-edge bg-deep p-6"
          >
            <span className="font-mono text-xs tracking-wider text-forge">
              {number}
            </span>
            <h3 className="mt-3 font-heading text-lg text-ghost">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-mist">{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
