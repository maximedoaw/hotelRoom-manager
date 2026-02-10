"use client";

import { useParams, useRouter } from "next/navigation";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { useUser } from "@clerk/nextjs";
import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { ChevronLeft, Calendar, CreditCard, X } from "lucide-react";
import { Navbar } from "../../components/Navbar";

function formatDate(d: Date) {
  return d.toLocaleDateString("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function RoomPage() {
  const params = useParams();
  const router = useRouter();
  const { isSignedIn, user } = useUser();
  const userId = user?.id ?? "";
  const id = params.id as Id<"rooms">;
  const room = useQuery(api.rooms.getById, { id });
  const createBooking = useMutation(api.bookings.create);

  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<
    "orange_money" | "mtn_momo" | "card" | null
  >(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const numNights = useMemo(() => {
    if (!startDate || !endDate || endDate <= startDate) return 0;
    return Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  }, [startDate, endDate]);

  const totalPrice = room ? numNights * room.price : 0;
  const canBook = room?.status === "available" && numNights > 0 && isSignedIn;

  const handleConfirmPayment = async () => {
    if (!selectedPayment || !room || !startDate || !endDate || !userId) return;
    setIsSubmitting(true);
    try {
      await createBooking({
        roomId: room._id,
        userId,
        startDate: startDate.getTime(),
        endDate: endDate.getTime(),
        paymentMethod: selectedPayment,
        totalPrice,
      });
      setShowPaymentModal(false);
      router.push("/bookings");
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (room === undefined) {
    return (
      <div className="min-h-screen bg-[#fafcfb]">
        <Navbar />
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="h-96 animate-pulse rounded-2xl bg-[#d8f3dc]/30" />
        </div>
      </div>
    );
  }

  if (room === null) {
    return (
      <div className="min-h-screen bg-[#fafcfb]">
        <Navbar />
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <p className="text-[#4a7c59]">Chambre introuvable.</p>
          <Link
            href="/chambres"
            className="mt-4 inline-block font-medium text-[#2d6a4f] hover:underline"
          >
            Retour à l’accueil
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fbf9]">
      <Navbar />
      <main>
        {/* Hero image pleine largeur */}
        <div className="relative h-[40vh] min-h-[280px] w-full bg-[#1a3c2e] sm:h-[50vh]">
          {room.imageUrl ? (
            <Image
              src={room.imageUrl}
              alt={room.name}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-[#95d5a8]/60 text-lg">
              Chambre sans image
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f2e22]/80 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:px-8">
            <div className="mx-auto max-w-6xl">
              <Link
                href="/chambres"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white/90 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
                Retour aux chambres
              </Link>
              <h1
                className="mt-2 font-display text-2xl font-bold text-white drop-shadow sm:text-3xl lg:text-4xl"
                style={{ fontFamily: "Fraunces, serif" }}
              >
                {room.name}
              </h1>
              <span
                className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-medium ${
                  room.status === "booked"
                    ? "bg-[#e5484d] text-white"
                    : "bg-white/20 text-white backdrop-blur-sm"
                }`}
              >
                {room.status === "booked" ? "Réservé" : "Disponible"}
              </span>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr,380px]">
            {/* Colonne gauche : description + prix */}
            <div className="lg:pt-2">
              <div className="rounded-2xl border border-[#d8f3dc]/50 bg-white p-6 shadow-sm sm:p-8">
                <p className="leading-relaxed text-[#1a3c2e] text-[15px] sm:text-base">
                  {room.description}
                </p>
                <div className="mt-6 flex items-baseline gap-2 border-t border-[#d8f3dc]/60 pt-6">
                  <span className="font-display text-2xl font-bold text-[#2d6a4f]" style={{ fontFamily: "Fraunces, serif" }}>
                    {room.price.toLocaleString("fr-FR")}
                  </span>
                  <span className="text-[#4a7c59]">FCFA / nuit</span>
                </div>
              </div>
            </div>

            {/* Colonne droite : réservation (sticky) */}
            {room.status === "available" && (
              <div className="lg:sticky lg:top-24 lg:self-start">
                <div className="rounded-2xl border border-[#d8f3dc]/60 bg-white p-6 shadow-md sm:p-7">
                  <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-[#1a3c2e]">
                  <Calendar className="h-5 w-5 text-[#2d6a4f]" />
                    Choisir votre séjour
                  </h2>

                  <div className="mt-5">
                  <DayPicker
                    mode="range"
                    selected={
                      startDate
                        ? { from: startDate, to: endDate ?? startDate }
                        : undefined
                    }
                    onSelect={(range) => {
                      if (range?.from) setStartDate(range.from);
                      if (range?.to) setEndDate(range.to);
                    }}
                    disabled={{ before: new Date() }}
                    className="mx-auto"
                  />
                  </div>

                  {/* Période + prix calculé automatiquement */}
                  {startDate && (
                    <div className="mt-5 space-y-3 rounded-xl bg-[#fafcfb] p-4 ring-1 ring-[#d8f3dc]/60">
                    {endDate && endDate > startDate ? (
                      <>
                        <p className="text-sm text-[#4a7c59]">
                          Du{" "}
                          <strong className="text-[#1a3c2e]">
                            {formatDate(startDate)}
                          </strong>{" "}
                          au{" "}
                          <strong className="text-[#1a3c2e]">
                            {formatDate(endDate)}
                          </strong>
                        </p>
                        <p className="text-sm text-[#4a7c59]">
                          {numNights} nuit{numNights > 1 ? "s" : ""}
                        </p>
                        <p className="border-t border-[#d8f3dc]/60 pt-3 text-lg font-semibold text-[#2d6a4f]">
                          Total : {totalPrice.toLocaleString("fr-FR")} FCFA
                        </p>
                      </>
                    ) : (
                      <p className="text-sm text-[#4a7c59]">
                        Sélectionnez la date de fin pour voir le total.
                      </p>
                    )}
                    </div>
                  )}

                  {!isSignedIn ? (
                    <p className="mt-5 text-sm text-[#4a7c59]">
                      <Link
                        href="/sign-in"
                        className="font-medium text-[#2d6a4f] hover:underline"
                      >
                        Connectez-vous
                      </Link>{" "}
                      pour réserver.
                    </p>
                  ) : (
                    <button
                      type="button"
                      disabled={!canBook}
                      onClick={() => setShowPaymentModal(true)}
                      className="mt-5 w-full rounded-xl bg-[#2d6a4f] px-4 py-3.5 font-semibold text-white transition hover:bg-[#1a3c2e] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Réserver
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal simulation paiement Orange Money / MTN MoMo */}
        {showPaymentModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-2xl border border-[#d8f3dc]/60 bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-[#d8f3dc]/60 p-5">
                <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-[#1a3c2e]">
                  <CreditCard className="h-5 w-5 text-[#2d6a4f]" />
                  Paiement
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    if (!isSubmitting) setShowPaymentModal(false);
                  }}
                  className="rounded-lg p-1.5 text-[#4a7c59] hover:bg-[#d8f3dc]/50"
                  aria-label="Fermer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-5">
                <p className="mb-4 rounded-xl bg-[#fafcfb] px-4 py-3 text-center text-lg font-semibold text-[#2d6a4f] ring-1 ring-[#d8f3dc]/60">
                  {totalPrice.toLocaleString("fr-FR")} FCFA
                </p>
                <p className="mb-4 text-center text-sm text-[#4a7c59]">
                  Choisissez votre mode de paiement (simulation)
                </p>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setSelectedPayment("orange_money")}
                    className={`flex w-full items-center justify-center gap-3 rounded-xl border-2 py-3.5 px-4 font-semibold transition ${
                      selectedPayment === "orange_money"
                        ? "border-[#ff6600] bg-[#fff5ef] text-[#c44f00]"
                        : "border-[#e8e8e8] bg-white text-[#ff6600] hover:border-[#ff6600]/50 hover:bg-[#fff5ef]/50"
                    }`}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff6600] text-lg font-bold text-white">
                      O
                    </span>
                    Orange Money
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedPayment("mtn_momo")}
                    className={`flex w-full items-center justify-center gap-3 rounded-xl border-2 py-3.5 px-4 font-semibold transition ${
                      selectedPayment === "mtn_momo"
                        ? "border-[#ffcc00] bg-[#fffbeb] text-[#b38600]"
                        : "border-[#e8e8e8] bg-white text-[#b38600] hover:border-[#ffcc00]/50 hover:bg-[#fffbeb]/50"
                    }`}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ffcc00] text-lg font-bold text-[#1a1a1a]">
                      M
                    </span>
                    MTN MoMo
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedPayment("card")}
                    className={`flex w-full items-center justify-center gap-3 rounded-xl border-2 py-3 px-4 text-sm font-medium transition ${
                      selectedPayment === "card"
                        ? "border-[#2d6a4f] bg-[#d8f3dc]/50 text-[#1a3c2e]"
                        : "border-[#e8e8e8] bg-white text-[#4a7c59] hover:border-[#2d6a4f]/40"
                    }`}
                  >
                    <CreditCard className="h-5 w-5" />
                    Carte bancaire
                  </button>
                </div>

                <div className="mt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowPaymentModal(false)}
                    disabled={isSubmitting}
                    className="flex-1 rounded-xl border border-[#4a7c59] py-2.5 font-medium text-[#4a7c59] hover:bg-[#d8f3dc]/30 disabled:opacity-50"
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    disabled={!selectedPayment || isSubmitting}
                    onClick={handleConfirmPayment}
                    className="flex-1 rounded-xl bg-[#2d6a4f] py-2.5 font-semibold text-white hover:bg-[#1a3c2e] disabled:opacity-50"
                  >
                    {isSubmitting ? "En cours…" : "Confirmer"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
