"use client";

import { ArrowDown } from "lucide-react";

type HeroProps = {
  onScrollToVibe: () => void;
};

export function Hero({ onScrollToVibe }: HeroProps) {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center pt-20 text-center sm:pt-28">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-forge">
        Stop guessing. Start forging.
      </p>
      <h1 className="mt-4 font-heading text-4xl leading-tight text-ghost sm:text-5xl md:text-6xl">
        Your Guardian&rsquo;s style,
        <br className="hidden sm:block" /> finally figured out.
      </h1>
      <p className="mt-6 max-w-xl text-base text-mist sm:text-lg">
        Describe an aesthetic in plain words. Shadeforge returns a complete
        Guardian look — armor, shaders, and the reasoning behind every choice.
      </p>
      <button
        type="button"
        onClick={onScrollToVibe}
        className="mt-10 inline-flex items-center gap-2 rounded-button bg-forge px-6 py-3 text-base font-medium text-white transition-colors duration-fast hover:bg-ember focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge"
      >
        Forge your first look
        <ArrowDown size={16} aria-hidden />
      </button>
    </section>
  );
}
