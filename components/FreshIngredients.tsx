"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function FreshIngredients() {
  const handleScrollToFlavours = () => {
    const el = document.querySelector("#flavours");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="ingredients" className="w-full py-20 lg:py-28 bg-[#fafaf8]">
      <div className="w-full max-w-[1700px] mx-auto px-6 sm:px-12 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Hands Toasting Cans in Blue Sky */}
          <div className="lg:col-span-6 relative h-[480px] sm:h-[580px] lg:h-[700px] rounded-[2.5rem] lg:rounded-[3rem] overflow-hidden shadow-sm border border-black/[0.08]">
            <Image
              src="/images/toast_hands_sky.jpg"
              alt="Two hands holding cold XTREME cans against vibrant summer sky"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Column: Editorial Typography & Philosophy */}
          <div className="lg:col-span-6 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-black/[0.08] text-xs sm:text-sm lg:text-base font-mono tracking-wider uppercase text-[#15181e]/85 shadow-2xs font-semibold">
              Pure Ingredients
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl text-[#15181e] tracking-tight leading-[0.92]">
                FRESH STARTS WITH <br />
                <span className="text-[#0066ff]">CLEAN INGREDIENTS.</span>
              </h2>
            </div>

            <p className="text-base sm:text-lg lg:text-xl text-[#15181e]/80 font-light leading-relaxed">
              The best flavors don&apos;t come from complicated formulas or 30
              grams of high-fructose corn syrup. Every can of XTREME is inspired
              by real fruits, crisp botanicals, and clean organic green coffee
              extract that deliver a refreshingly authentic taste from the very
              first sip. Because when the ingredients feel fresh, every moment
              does too.
            </p>

            {/* 3 Macro Cards Underneath */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-black/[0.08]">
              <div className="p-5 rounded-2xl bg-white border border-black/[0.06] text-center shadow-2xs space-y-1.5">
                <div className="text-xs sm:text-sm lg:text-base font-mono font-bold text-[#15181e] uppercase">
                  Natural
                </div>
                <div className="text-xs sm:text-sm text-[#15181e]/65 font-light">
                  Green coffee bean
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-black/[0.06] text-center shadow-2xs space-y-1.5">
                <div className="text-xs sm:text-sm lg:text-base font-mono font-bold text-[#15181e] uppercase">
                  Botanical
                </div>
                <div className="text-xs sm:text-sm text-[#15181e]/65 font-light">
                  Taurine & Theanine
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-black/[0.06] text-center shadow-2xs space-y-1.5">
                <div className="text-xs sm:text-sm lg:text-base font-mono font-bold text-[#15181e] uppercase">
                  Fresh
                </div>
                <div className="text-xs sm:text-sm text-[#15181e]/65 font-light">
                  Glacial cold base
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleScrollToFlavours}
                className="inline-flex items-center gap-3 px-8 lg:px-10 py-4 lg:py-5 rounded-full bg-[#0066ff] hover:bg-[#0052cc] text-white font-bold text-sm sm:text-base lg:text-lg uppercase tracking-wider transition-all hover:scale-105 active:scale-95 shadow-md shadow-[#0066ff]/20"
              >
                <span>Find Your Flavour</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
