"use client";

import Link from "next/link";

export function LandingHero() {
  return (
    <section className="relative min-h-[85vh] overflow-hidden bg-[#0f2e22]">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,46,34,0.7)_0%,rgba(15,46,34,0.4)_50%,rgba(15,46,34,0.9)_100%)]" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cpath fill=\'%232d6a4f\' fill-opacity=\'0.08\' d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/svg%3E')] opacity-60" />
      <div className="relative mx-auto flex min-h-[85vh] max-w-6xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-[#95d5a8]">
          Hotel Manager
        </p>
        <h1
          className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.15] text-white sm:text-5xl md:text-6xl lg:text-7xl"
          style={{ fontFamily: "Fraunces, serif" }}
        >
          Le confort dont vous rêvez, à portée de clic
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#b8e0c4] sm:text-xl">
          Découvrez nos chambres, réservez en quelques secondes avec Orange Money ou MTN MoMo.
          Un accueil chaleureux vous attend.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:gap-5">
          <Link
            href="#chambres"
            className="inline-flex items-center justify-center rounded-xl bg-[#2d6a4f] px-8 py-4 font-semibold text-white shadow-lg shadow-[#2d6a4f]/30 transition hover:bg-[#3d7a5f]"
          >
            Voir les chambres
          </Link>
          <Link
            href="/sign-in"
            className="inline-flex items-center justify-center rounded-xl border-2 border-[#95d5a8] bg-transparent px-8 py-4 font-semibold text-[#95d5a8] transition hover:bg-[#95d5a8]/10"
          >
            Me connecter
          </Link>
        </div>
      </div>
    </section>
  );
}
