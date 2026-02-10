"use client";

import Image from "next/image";
import Link from "next/link";
import { Bed, Star, ArrowRight } from "lucide-react";
import type { Id } from "@/convex/_generated/dataModel";

type Room = {
  _id: Id<"rooms">;
  name: string;
  description: string;
  price: number;
  status: "available" | "booked";
  rating?: number;
  imageUrl: string | null;
};

export function RoomCard({ room }: { room: Room }) {
  return (
    <Link
      href={`/room/${room._id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#d8f3dc]/60 bg-white shadow-sm transition hover:border-[#2d6a4f]/30 hover:shadow-md"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#d8f3dc]/40">
        {room.imageUrl ? (
          <Image
            src={room.imageUrl}
            alt={room.name}
            fill
            className="object-cover transition duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#4a7c59]/50">
            <Bed className="h-14 w-14" />
          </div>
        )}
        <span
          className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-medium ${
            room.status === "booked"
              ? "bg-[#e5484d] text-white"
              : "bg-white/95 text-[#1a3c2e] shadow-sm"
          }`}
        >
          {room.status === "booked" ? "Réservé" : "Disponible"}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3
          className="font-display text-xl font-semibold text-[#1a3c2e]"
          style={{ fontFamily: "Fraunces, serif" }}
        >
          {room.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#4a7c59]">
          {room.description}
        </p>
        <div className="mt-auto flex items-center justify-between pt-5">
          <div className="flex items-center gap-3">
            {room.rating != null && (
              <span className="flex items-center gap-1 text-sm text-[#4a7c59]">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {room.rating}
              </span>
            )}
            <span className="text-base font-semibold text-[#2d6a4f]">
              {room.price.toLocaleString("fr-FR")} <span className="font-normal text-[#4a7c59]">FCFA/nuit</span>
            </span>
          </div>
          <span className="flex items-center gap-1 text-sm font-medium text-[#2d6a4f] opacity-0 transition group-hover:opacity-100">
            Voir
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
