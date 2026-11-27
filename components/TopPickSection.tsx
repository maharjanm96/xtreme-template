"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function TopPickSection() {
  const handleScrollToFlavours = () => {
    const el = document.querySelector("#flavours");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="top-picks" className="w-full py-16 sm:py-20 lg:py-28 bg-[#fafaf8]">
      <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 xl:gap-20 items-center">
          {/* Left Column: Lime Can on Sunlit Rock Photography in rounded frame */}
          <div className="lg:col-span-6 relative h-[380px] sm:h-[520px] lg:h-[660px] rounded-2xl sm:rounded-[2.5rem] lg:rounded-[3rem] overflow-hidden shadow-sm">
            <Image
              src="/images/can_on_rock.jpg"
              alt="XTREME Lime energy drink can sitting on sunlit natural rock with wildflowers"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Column: Editorial Typography & Lime Accents */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#bedb03]/30 text-[#4e6300] text-xs sm:text-sm lg:text-base font-mono tracking-wider uppercase font-semibold">
              Artisanal Formulation · Fresh Lime
            </div>

            <div className="space-y-2 sm:space-y-3">
              <h2 className="font-display text-4xl sm:text-6xl lg:text-8xl text-[#15181e] tracking-tight leading-[0.92]">
                OUR TOP PICKS
              </h2>
              <p className="text-sm sm:text-base lg:text-xl text-[#15181e]/65 font-light">
                Daily nourishment crafted to vitalize and support your body&apos;s
                natural wellness.
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h3 className="font-display text-3xl sm:text-5xl lg:text-6xl text-[#4e6300] tracking-wide">
                Atomic Lime Freshpop
              </h3>
              <p className="text-sm sm:text-base lg:text-xl text-[#15181e]/80 font-light leading-relaxed">
                A sharp citrus surge extracted from cold-pressed key lime and
                balanced with pure Himalayan mineral salts. Crisp, effervescent,
                and instantly refreshing under the afternoon sun.
              </p>
            </div>

            {/* Formula Features Breakdown with Lime Accents */}
            <div className="pt-2 grid grid-cols-3 gap-3 sm:gap-4 text-center">
              <div className="p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-white shadow-2xs">
                <div className="font-display text-xl sm:text-3xl lg:text-4xl text-[#15181e]">
                  180mg
                </div>
                <div className="text-[10px] sm:text-xs font-mono text-[#15181e]/65 uppercase font-medium">
                  Green Coffee
                </div>
              </div>
              <div className="p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-white shadow-2xs">
                <div className="font-display text-xl sm:text-3xl lg:text-4xl text-[#4e6300] font-bold">
                  0g
                </div>
                <div className="text-[10px] sm:text-xs font-mono text-[#4e6300] uppercase font-medium">
                  Sugar
                </div>
              </div>
              <div className="p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-white shadow-2xs">
                <div className="font-display text-xl sm:text-3xl lg:text-4xl text-[#15181e]">
                  1000mg
                </div>
                <div className="text-[10px] sm:text-xs font-mono text-[#15181e]/65 uppercase font-medium">
                  Taurine
                </div>
              </div>
            </div>

            <div className="pt-2 sm:pt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs sm:text-sm lg:text-base font-mono text-[#4e6300] font-medium">
                100% Recyclable Aluminum Can
              </div>

              <button
                onClick={handleScrollToFlavours}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 lg:px-10 py-3.5 sm:py-4 lg:py-5 rounded-full bg-[#bedb03] hover:bg-[#b0cc00] text-[#15181e] font-bold text-sm sm:text-base lg:text-lg uppercase tracking-wider transition-all hover:scale-105 active:scale-95 shadow-md shadow-[#bedb03]/30"
              >
                <span>Discover Flavour</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
