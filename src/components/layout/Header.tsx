"use client";

import Link from "next/link";
import { Show, SignInButton, UserButton } from "@clerk/nextjs";
import { Nav } from "./Nav";

const clerkConfigured = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
);

export function Header() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 h-16 border-b border-edge bg-deep">
      <div className="mx-auto flex h-full max-w-content items-center justify-between px-6 md:px-12">
        <Link
          href="/"
          className="rounded-sm font-heading text-xl font-semibold text-ghost focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge"
        >
          Shadeforge
        </Link>
        <div className="flex items-center gap-6">
          <Nav />
          {clerkConfigured ? <AuthArea /> : null}
        </div>
      </div>
    </header>
  );
}

function AuthArea() {
  return (
    <div className="flex items-center">
      <Show when="signed-in">
        <UserButton />
      </Show>
      <Show when="signed-out">
        <SignInButton mode="modal">
          <button
            type="button"
            className="rounded-button border border-edge px-4 py-2 text-sm font-medium text-ghost transition-colors duration-fast hover:bg-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge"
          >
            Sign in
          </button>
        </SignInButton>
      </Show>
    </div>
  );
}
