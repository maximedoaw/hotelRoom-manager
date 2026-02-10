"use client";

import Link from "next/link";

export function LandingCta() {
  return (
    <section className="bg-[#1a3c2e] py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2
          className="font-display text-3xl font-bold text-white sm:text-4xl"
          style={{ fontFamily: "Fraunces, serif" }}
        >
          Prêt à réserver ?
        </h2>
        <p className="mt-4 text-lg text-[#95d5a8]">
          Choisissez votre chambre et réservez en quelques clics.
        </p>
        <Link
          href="#chambres"
          className="mt-8 inline-flex rounded-xl bg-[#2d6a4f] px-8 py-4 font-semibold text-white transition hover:bg-[#3d7a5f]"
        >
          Voir le catalogue
        </Link>
      </div>
    </section>
  );
}
