"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Comment réserver une chambre ?",
    answer:
      "Parcourez nos chambres, choisissez vos dates sur la page de la chambre, puis validez votre réservation. Vous pouvez payer par Orange Money, MTN MoMo ou carte bancaire.",
  },
  {
    question: "Quels moyens de paiement sont acceptés ?",
    answer:
      "Nous acceptons Orange Money, MTN MoMo et la carte bancaire. Le paiement est sécurisé et la réservation est confirmée immédiatement.",
  },
  {
    question: "Puis-je annuler ou modifier ma réservation ?",
    answer:
      "Consultez la page « Mes réservations » après connexion. Pour toute modification ou annulation, contactez-nous au plus tôt.",
  },
  {
    question: "À quelle heure sont l'arrivée et le départ ?",
    answer:
      "L'enregistrement se fait à partir de 14h et le départ est prévu avant 11h. Des aménagements peuvent être proposés sur demande.",
  },
];

export function LandingFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#f8fbf9] py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            className="font-display text-3xl font-bold text-[#1a3c2e] sm:text-4xl"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            Questions fréquentes
          </h2>
          <p className="mt-3 text-lg text-[#4a7c59]">
            Tout ce que vous devez savoir avant de réserver.
          </p>
        </div>
        <ul className="mt-12 space-y-3">
          {faqs.map((faq, i) => (
            <li
              key={i}
              className="overflow-hidden rounded-xl border border-[#d8f3dc]/60 bg-white shadow-sm"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left font-medium text-[#1a3c2e] hover:bg-[#fafcfb]"
              >
                {faq.question}
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#2d6a4f] transition-transform ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === i && (
                <div className="border-t border-[#d8f3dc]/60 px-5 py-4 text-[#4a7c59] leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
