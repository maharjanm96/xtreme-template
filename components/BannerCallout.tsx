"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function BannerCallout() {
  const handleScrollToFlavours = () => {
    const el = document.querySelector("#flavours");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="w-full py-8 sm:py-12 lg:py-16 px-6 sm:px-12 lg:px-20 bg-[#fafaf8]">
      <div className="w-full relative overflow-hidden min-h-[500px] sm:min-h-[580px] lg:min-h-[640px] rounded-[2.5rem] lg:rounded-[3rem] flex items-end shadow-sm">
        {/* Background Photography with Cold Cans in Ice */}
        <Image
          src="/images/hero_energy_splash.jpg"
          alt="Cold XTREME cans in ice water splash"
          fill
          className="object-cover"
        />

        {/* Dark Soft Gradient Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent pointer-events-none" />

        {/* Content Container (Full Width Spanning) */}
        <div className="relative z-10 w-full max-w-[1700px] mx-auto p-8 sm:p-14 lg:p-20 xl:p-24 space-y-6">
          <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl text-white tracking-tight leading-[0.92]">
            READY TO TASTE THE FRESHNESS?
          </h2>

          <p className="text-base sm:text-xl lg:text-2xl text-white/85 font-light max-w-2xl leading-relaxed">
            Every refreshing sip starts with ingredients inspired by nature. Now
            it&apos;s time to discover the flavour that fits your daily flow.
          </p>

          <div className="pt-2">
            <button
              onClick={handleScrollToFlavours}
              className="inline-flex items-center gap-3 px-8 lg:px-10 py-4 lg:py-5 rounded-full bg-[#0066ff] hover:bg-[#0052cc] text-white font-bold text-sm sm:text-base lg:text-lg uppercase tracking-wider transition-all hover:scale-105 active:scale-95 shadow-xl shadow-[#0066ff]/25"
            >
              <span>Explore Your Flavour</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
