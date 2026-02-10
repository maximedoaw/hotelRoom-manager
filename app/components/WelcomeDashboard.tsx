"use client";

import { useUser } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import Link from "next/link";
import { Calendar, LayoutDashboard, Bed, ArrowRight } from "lucide-react";
import { RoomCard } from "./RoomCard";

const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim().toLowerCase() ?? "";

export function WelcomeDashboard() {
  const { user } = useUser();
  const rooms = useQuery(api.rooms.list);
  const firstName = user?.firstName ?? user?.username ?? "vous";
  const userEmail = user?.primaryEmailAddress?.emailAddress?.toLowerCase() ?? "";
  const isAdmin = Boolean(ADMIN_EMAIL && userEmail === ADMIN_EMAIL);

  const featuredRooms = rooms?.slice(0, 3) ?? [];

  return (
    <div className="min-h-screen bg-[#fafcfb]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#d8f3dc]/60 bg-white p-8 shadow-sm sm:p-10">
          <h1
            className="font-display text-3xl font-bold text-[#1a3c2e] sm:text-4xl"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            Bonjour, {firstName}
          </h1>
          <p className="mt-2 text-lg text-[#4a7c59]">
            Bienvenue sur votre espace. Réservez une chambre ou consultez vos réservations.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/chambres"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2d6a4f] px-6 py-3.5 font-semibold text-white transition hover:bg-[#1a3c2e]"
            >
              <Bed className="h-5 w-5" />
              Voir les chambres
            </Link>
            <Link
              href="/bookings"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#2d6a4f] bg-transparent px-6 py-3.5 font-semibold text-[#2d6a4f] transition hover:bg-[#d8f3dc]/40"
            >
              <Calendar className="h-5 w-5" />
              Mes réservations
            </Link>
            {isAdmin && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#4a7c59] bg-transparent px-6 py-3.5 font-semibold text-[#4a7c59] transition hover:bg-[#d8f3dc]/30"
              >
                <LayoutDashboard className="h-5 w-5" />
                Administration
              </Link>
            )}
          </div>
        </div>

        {featuredRooms.length > 0 && (
          <div className="mt-14">
            <div className="flex items-center justify-between">
              <h2
                className="font-display text-2xl font-bold text-[#1a3c2e]"
                style={{ fontFamily: "Fraunces, serif" }}
              >
                Chambres à la une
              </h2>
              <Link
                href="/chambres"
                className="flex items-center gap-1 text-sm font-medium text-[#2d6a4f] hover:underline"
              >
                Tout voir
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredRooms.map((room) => (
                <RoomCard key={room._id} room={room} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
