"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Navbar } from "../components/Navbar";
import { RoomCard } from "../components/RoomCard";

export default function ChambresPage() {
  const rooms = useQuery(api.rooms.list);

  return (
    <div className="min-h-screen bg-[#fafcfb]">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1
          className="font-display text-3xl font-bold text-[#1a3c2e] sm:text-4xl"
          style={{ fontFamily: "Fraunces, serif" }}
        >
          Nos chambres
        </h1>
        <p className="mt-2 text-lg text-[#4a7c59]">
          Choisissez votre chambre et réservez en quelques clics.
        </p>
        {rooms === undefined ? (
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-[420px] animate-pulse rounded-2xl bg-[#d8f3dc]/40"
              />
            ))}
          </div>
        ) : rooms.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#d8f3dc] bg-white p-12 text-center">
            <p className="text-[#4a7c59]">Aucune chambre pour le moment.</p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => (
              <RoomCard key={room._id} room={room} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
