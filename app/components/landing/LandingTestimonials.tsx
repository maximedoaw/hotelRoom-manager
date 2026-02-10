"use client";

import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Un accueil impeccable et des chambres très propres. La réservation en ligne a été fluide, je recommande.",
    author: "Marie K.",
    role: "Voyageuse",
  },
  {
    quote: "J'ai réservé via Orange Money en deux minutes. Pratique et rassurant. On reviendra.",
    author: "Jean-Paul D.",
    role: "Client régulier",
  },
  {
    quote: "Calme, confort et simplicité. Exactement ce qu'il nous fallait pour un court séjour.",
    author: "Aïcha M.",
    role: "En déplacement",
  },
];

export function LandingTestimonials() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            className="font-display text-3xl font-bold text-[#1a3c2e] sm:text-4xl"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            Ils nous font confiance
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-lg text-[#4a7c59]">
            Retrouvez les avis de nos clients.
          </p>
        </div>
        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="relative rounded-2xl border border-[#d8f3dc]/60 bg-[#fafcfb] p-6 shadow-sm"
            >
              <Quote className="absolute right-4 top-4 h-8 w-8 text-[#2d6a4f]/20" />
              <p className="relative text-[#1a3c2e] leading-relaxed">
                « {t.quote} »
              </p>
              <p className="mt-4 font-semibold text-[#2d6a4f]">{t.author}</p>
              <p className="text-sm text-[#4a7c59]">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
