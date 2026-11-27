"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";

export default function Hero() {
  const [activeFlavour] = useState<"Classic" | "Strawberry" | "Lime">(
    "Classic",
  );

  const flavours = [
    {
      name: "Classic",
      tagline: "Original Royal Blue Rush",
      img: "/images/hero-bg.jpg",
    },
    {
      name: "Strawberry",
      tagline: "Wild Alpine Strawberry Burst",
      img: "/images/card_strawberry.jpg",
    },
    {
      name: "Lime",
      tagline: "Crisp Sunlit Mountain Lime",
      img: "/images/can_on_rock.jpg",
    },
  ] as const;

  const currentFlavourData =
    flavours.find((f) => f.name === activeFlavour) || flavours[0];

  const handleScrollToFlavours = () => {
    const el = document.querySelector("#flavours");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#15181e] flex flex-col min-h-[calc(100svh-100px)] lg:min-h-[calc(100svh-116px)]">
      {/* Full-Bleed Hero Viewport Canvas */}
      <div className="relative w-full flex-1 flex flex-col justify-between overflow-hidden min-h-[480px] lg:min-h-[540px]">
        {/* Background Image Layer (Full Width Edge-to-Edge) */}
        <div className="absolute inset-0 z-0">
          <Image
            src={currentFlavourData.img}
            alt={`XTREME Energy ${activeFlavour} in the Himalayas`}
            fill
            priority
            className="object-cover object-center transition-all duration-700 ease-out"
          />
          {/* Editorial Gradient Scrims for Perfect Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/55" />
          <div className="absolute inset-0 bg-radial from-transparent via-transparent to-black/40" />
        </div>

        {/* Content Container (Spanning with generous edge padding) */}
        <div className="relative z-10 w-full max-w-[1500px] 2xl:max-w-[1700px] mx-auto flex flex-col justify-between flex-1 p-6 sm:p-10 lg:p-12 xl:p-14">
          {/* Center Brand Display Typography */}
          <div className="my-auto py-8 sm:py-12 lg:py-16 text-center pointer-events-none select-none">
            <p className="text-base sm:text-xl lg:text-2xl xl:text-3xl text-white/90 max-w-3xl mx-auto font-sans font-light tracking-wide leading-relaxed drop-shadow-lg">
              Raw electrical energy distilled from organic green coffee & alpine
              glacial water. Zero sugar. Zero crash.
            </p>
          </div>

          {/* Bottom Action Bar: Order CTA & Clean Specs */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 lg:pt-8 border-t border-white/20">
            <button
              onClick={handleScrollToFlavours}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 sm:px-10 lg:px-12 py-3.5 lg:py-4 rounded-full bg-[#0066ff] hover:bg-[#0052cc] text-white text-sm sm:text-base lg:text-lg tracking-wide transition-all duration-200 group pointer-events-auto"
            >
              <span className="font-mono font-semibold uppercase">
                Explore The Lineup
              </span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>

            <div className="flex items-center gap-8 sm:gap-12 lg:gap-16 text-white text-sm sm:text-base lg:text-lg font-mono">
              <div className="text-center sm:text-left">
                <span className="block text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold font-display">
                  180MG
                </span>
                <span className="text-xs sm:text-sm lg:text-base text-white/80 uppercase font-mono tracking-wider">
                  Clean Caffeine
                </span>
              </div>
              <div className="h-10 w-px bg-white/25" />
              <div className="text-center sm:text-left">
                <span className="block text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold font-display">
                  0G
                </span>
                <span className="text-xs sm:text-sm lg:text-base text-white/80 uppercase font-mono tracking-wider">
                  Sugar Added
                </span>
              </div>
              <div className="h-10 w-px bg-white/25" />
              <div className="text-center sm:text-left">
                <span className="block text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold font-display">
                  5 CAL
                </span>
                <span className="text-xs sm:text-sm lg:text-base text-white/80 uppercase font-mono tracking-wider">
                  Per Can
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Bottom Marquee Ribbon (As Before) */}
      <div className="w-full bg-[#fafaf8] py-4 sm:py-6 px-4 sm:px-8 lg:px-12 select-none">
        <div className="max-w-[1500px] 2xl:max-w-[1700px] mx-auto py-3.5 sm:py-4 px-6 sm:px-8 rounded-full bg-white border border-black/[0.08] shadow-xs overflow-hidden">
          <div className="animate-marquee flex items-center gap-10 text-xs sm:text-sm lg:text-base font-semibold uppercase tracking-widest text-[#15181e]/85">
            {[...Array(2)].map((_, i) => (
              <React.Fragment key={i}>
                <span>High Voltage Energy</span>
                <span className="text-[#0066ff] text-lg">✦</span>
                <span>180mg Clean Green Coffee Caffeine</span>
                <span className="text-[#0066ff] text-lg">✦</span>
                <span>Zero Sugar & Zero Crash</span>
                <span className="text-[#0066ff] text-lg">✦</span>
                <span>1,000mg Pure Taurine</span>
                <span className="text-[#0066ff] text-lg">✦</span>
                <span>Sub-Zero Mountain Crispness</span>
                <span className="text-[#0066ff] text-lg">✦</span>
                <span>100% Recyclable Aluminum Can</span>
                <span className="text-[#0066ff] text-lg">✦</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
