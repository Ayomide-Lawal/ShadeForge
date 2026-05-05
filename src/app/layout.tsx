import type { Metadata } from "next";
import "@/styles/globals.css";
import { Providers } from "./providers";
import { Header } from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Shadeforge",
  description:
    "The AI-powered style companion for Destiny 2 — describe your vibe, build your look, and save your best Guardian fits.",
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
        </Providers>
      </body>
    </html>
  );
}
