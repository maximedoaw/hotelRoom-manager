"use client";

import { useUser } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import Link from "next/link";
import { Navbar } from "../components/Navbar";
import { Calendar } from "lucide-react";

export default function BookingsPage() {
  const { user, isLoaded } = useUser();
  const bookings = useQuery(
    api.bookings.listUserBookings,
    user?.id ? { userId: user.id } : "skip"
  );

  if (!isLoaded) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="mx-auto max-w-4xl px-4 py-12">
          <div className="h-64 animate-pulse rounded-3xl bg-[#D8F3DC]/50" />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="mx-auto max-w-4xl px-4 py-12 text-center">
          <p className="text-[#52796F]">Veuillez vous connecter pour voir vos réservations.</p>
          <Link href="/sign-in" className="mt-4 inline-block text-[#2D6A4F] hover:underline">
            Connexion
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <h1
          className="font-display text-3xl font-bold text-[#1B4332]"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Mes réservations
        </h1>
        <p className="mt-2 text-[#52796F]">
          Liste de vos réservations passées et à venir.
        </p>

        {bookings === undefined ? (
          <div className="mt-8 space-y-4">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="h-32 animate-pulse rounded-2xl bg-[#D8F3DC]/50"
              />
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <div className="mt-10 rounded-2xl bg-[#D8F3DC]/50 p-8 text-center text-[#52796F]">
            Vous n’avez aucune réservation.
            <Link href="/" className="mt-4 block text-[#2D6A4F] hover:underline">
              Voir les chambres
            </Link>
          </div>
        ) : (
          <ul className="mt-8 space-y-4">
            {bookings.map((b) => (
              <li
                key={b._id}
                className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md sm:flex-row"
              >
                <div className="flex-1 p-5">
                  <h2 className="font-semibold text-[#1B4332]">
                    {b.room?.name ?? "Chambre"}
                  </h2>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-[#52796F]">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(b.startDate).toLocaleDateString("fr-FR")} →{" "}
                      {new Date(b.endDate).toLocaleDateString("fr-FR")}
                    </span>
                  </div>
                  <p className="mt-2 text-[#2D6A4F] font-medium">
                    {b.totalPrice.toLocaleString("fr-FR")} FCFA
                  </p>
                </div>
                <div className="border-t sm:border-t-0 sm:border-l border-[#D8F3DC] p-5 flex items-center">
                  <Link
                    href={`/room/${b.roomId}`}
                    className="text-sm font-medium text-[#2D6A4F] hover:underline"
                  >
                    Voir la chambre
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
