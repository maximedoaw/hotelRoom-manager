"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { RoomCard } from "../RoomCard";

export function LandingRooms() {
  const rooms = useQuery(api.rooms.list);

  return (
    <section id="chambres" className="scroll-mt-20 bg-[#f8fbf9] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            className="font-display text-3xl font-bold text-[#1a3c2e] sm:text-4xl"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            Nos chambres
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-lg text-[#4a7c59]">
            Chaque espace est conçu pour votre bien-être. Réservez en toute simplicité.
          </p>
        </div>
        {rooms === undefined ? (
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-[420px] animate-pulse rounded-2xl bg-[#d8f3dc]/40"
              />
            ))}
          </div>
        ) : rooms.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#d8f3dc] bg-white p-12 text-center">
            <p className="text-[#4a7c59]">Aucune chambre pour le moment.</p>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => (
              <RoomCard key={room._id} room={room} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
