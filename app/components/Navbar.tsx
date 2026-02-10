"use client";

import Link from "next/link";
import { useUser, SignInButton, UserButton } from "@clerk/nextjs";
import { LayoutDashboard, Calendar } from "lucide-react";

const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim().toLowerCase() ?? "";

export function Navbar() {
  const { isSignedIn, user } = useUser();
  const userEmail = user?.primaryEmailAddress?.emailAddress?.toLowerCase() ?? "";
  const isAdmin = Boolean(ADMIN_EMAIL && userEmail === ADMIN_EMAIL);

  return (
    <header className="sticky top-0 z-50 border-b border-[#d8f3dc]/50 bg-[#fafcfb]/95 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-display text-xl font-semibold text-[#1a3c2e] hover:text-[#2d6a4f]"
          style={{ fontFamily: "Fraunces, serif" }}
        >
          Hotel Manager
        </Link>
        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/chambres"
            className="text-sm font-medium text-[#4a7c59] hover:text-[#2d6a4f]"
          >
            Chambres
          </Link>
          {isSignedIn && (
            <>
              <Link
                href="/bookings"
                className="flex items-center gap-1.5 text-sm font-medium text-[#4a7c59] hover:text-[#2d6a4f]"
              >
                <Calendar className="h-4 w-4 shrink-0" />
                <span className="hidden sm:inline">Mes réservations</span>
              </Link>
              {isAdmin && (
                <Link
                  href="/admin"
                  className="flex items-center gap-1.5 text-sm font-medium text-[#4a7c59] hover:text-[#2d6a4f]"
                >
                  <LayoutDashboard className="h-4 w-4 shrink-0" />
                  Admin
                </Link>
              )}
              <div className="flex items-center rounded-full bg-[#d8f3dc]/50 p-0.5 ring-1 ring-[#2d6a4f]/20">
                <UserButton
                  afterSignOutUrl="/"
                  appearance={{
                    elements: {
                      avatarBox: "h-9 w-9 rounded-full ring-2 ring-[#2d6a4f]/20",
                    },
                    variables: {
                      colorPrimary: "#2d6a4f",
                      colorBackground: "#fafcfb",
                      borderRadius: "0.75rem",
                    },
                  }}
                />
              </div>
            </>
          )}
          {!isSignedIn && (
            <SignInButton mode="modal">
              <button
                type="button"
                className="rounded-xl bg-[#2d6a4f] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#1a3c2e]"
              >
                Connexion
              </button>
            </SignInButton>
          )}
        </div>
      </nav>
    </header>
  );
}
