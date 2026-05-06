import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@/styles/globals.css";
import { Providers } from "./providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://shadeforge.app";
const SITE_DESCRIPTION =
  "The AI-powered style companion for Destiny 2 — describe your vibe, build your look, and save your best Guardian fits.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Shadeforge — Your Guardian's style, finally figured out.",
    template: "%s — Shadeforge",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Shadeforge",
  keywords: [
    "Destiny 2",
    "fashion",
    "shaders",
    "transmog",
    "Guardian",
    "AI",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Shadeforge",
    title: "Shadeforge — Your Guardian's style, finally figured out.",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: ["/og-image.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shadeforge",
    description: SITE_DESCRIPTION,
    images: ["/og-image.svg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0F",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
