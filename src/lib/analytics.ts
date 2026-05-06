import { track } from "@vercel/analytics";

type AnalyticsProps = Record<string, string | number | boolean | null>;

export function trackEvent(name: string, props?: AnalyticsProps) {
  if (process.env.NODE_ENV === "production") {
    track(name, props);
  } else if (typeof window !== "undefined") {
    console.log(`[analytics] ${name}`, props ?? {});
  }
}
