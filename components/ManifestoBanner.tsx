"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

export default function ManifestoBanner() {
  const handleScrollToIngredients = () => {
    const el = document.querySelector("#ingredients");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="manifesto" className="w-full py-20 sm:py-28 lg:py-32 bg-white border-y border-black/[0.08] relative overflow-hidden">
      {/* Subtle natural radial lighting in background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0066ff]/8 via-transparent to-transparent pointer-events-none" />

      <div className="w-full max-w-[1400px] 2xl:max-w-[1600px] mx-auto px-6 sm:px-12 lg:px-16 text-center relative z-10 space-y-8">
        <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-8xl text-[#15181e] leading-[1.04] tracking-tight">
          REAL INGREDIENTS. ORGANIC GREEN COFFEE. NO SUGAR, NO SHORTCUTS. HEALTHY ENERGY, MADE DELICIOUS.
        </h2>

        <p className="text-base sm:text-xl lg:text-2xl text-[#15181e]/75 max-w-3xl mx-auto font-light leading-relaxed">
          Made to power your body and support your focus seamlessly into the life you love to live.
          No synthetic dyes, no chemical jitter, and zero sugar crashes.
        </p>

        <div className="pt-4">
          <button
            onClick={handleScrollToIngredients}
            className="inline-flex items-center gap-3 px-8 lg:px-10 py-4 lg:py-5 rounded-full bg-[#0066ff] hover:bg-[#0052cc] text-white font-bold text-sm sm:text-base lg:text-lg uppercase tracking-wider transition-all hover:scale-105 active:scale-95 shadow-md shadow-[#0066ff]/20"
          >
            <span>Learn more about us</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
