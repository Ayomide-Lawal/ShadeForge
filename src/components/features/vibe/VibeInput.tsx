"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const VIBE_MAX_CHARS = 280;
const COUNTER_THRESHOLD = 200;

type VibeInputProps = {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  onSubmitShortcut?: () => void;
};

export function VibeInput({
  value,
  onChange,
  disabled,
  onSubmitShortcut,
}: VibeInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value]);

  const showCounter = value.length >= COUNTER_THRESHOLD;

  return (
    <div className="w-full">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, VIBE_MAX_CHARS))}
        onKeyDown={(e) => {
          if (
            (e.metaKey || e.ctrlKey) &&
            e.key === "Enter" &&
            onSubmitShortcut
          ) {
            e.preventDefault();
            onSubmitShortcut();
          }
        }}
        disabled={disabled}
        rows={1}
        placeholder="Describe your vibe — dark void Hunter, solar knight, void academic…"
        aria-label="Vibe description"
        className={cn(
          "w-full resize-none border-0 border-b border-edge bg-transparent px-0 py-4 text-lg text-ghost placeholder:text-fade focus:border-forge focus:outline-none disabled:opacity-50",
        )}
      />
      <div className="mt-2 flex justify-end" aria-live="polite">
        {showCounter ? (
          <span className="font-mono text-xs text-mist">
            {value.length} / {VIBE_MAX_CHARS}
          </span>
        ) : null}
      </div>
    </div>
  );
}
