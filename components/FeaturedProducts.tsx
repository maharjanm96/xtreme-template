"use client";

import { PRODUCT_FLAVOURS, ProductFlavour } from "@/lib/data";
import Image from "next/image";

interface FeaturedProductsProps {
  onSelectFlavour?: (flavour: ProductFlavour) => void;
}

export default function FeaturedProducts({
  onSelectFlavour,
}: FeaturedProductsProps) {
  return (
    <section id="flavours" className="w-full py-20 lg:py-28 bg-[#fafaf8]">
      <div className="w-full max-w-[1700px] mx-auto px-6 sm:px-12 lg:px-16 xl:px-20">
        {/* Minimal Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20 space-y-3">
          <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl text-[#15181e] tracking-tight">
            FEATURED PRODUCTS
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-[#15181e]/60 font-light">
            Three cold-carbonated formulations: Classic Blue, Strawberry Pink,
            and Lime Green.
          </p>
        </div>

        {/* 3 Color-Coded Minimalist Products without outer card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 xl:gap-12">
          {PRODUCT_FLAVOURS.map((f) => (
            <div
              key={f.id}
              onClick={() => onSelectFlavour?.(f)}
              className="group flex flex-col cursor-pointer"
            >
              {/* Header: Name with respective flavor color & Category */}
              <div className="flex items-baseline justify-between pb-3 sm:pb-4">
                <h3
                  className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-wide transition-transform duration-300 group-hover:translate-x-1"
                  style={{ color: f.accentColor }}
                >
                  {f.name}
                </h3>
                <span
                  className="text-xs sm:text-sm font-mono uppercase tracking-wider font-semibold"
                  style={{ color: f.accentColor }}
                >
                  {f.category}
                </span>
              </div>

              {/* Product Image Frame */}
              <div
                className="relative w-full h-[380px] sm:h-[440px] lg:h-[480px] rounded-2xl sm:rounded-[2.2rem] overflow-hidden bg-white shadow-sm transition-all duration-300 group-hover:shadow-md"
                style={{ borderColor: `${f.accentColor}30` }}
              >
                <Image
                  src={f.cardImage}
                  alt={f.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Bottom: Subtitle & Themed Link */}
              <div className="pt-3 sm:pt-4 flex items-center justify-between text-sm sm:text-base text-[#15181e]/75">
                <span className="font-light">{f.subtitle}</span>
                <span
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold uppercase tracking-wider group-hover:translate-x-1.5 transition-transform"
                  style={{ color: f.accentColor }}
                ></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
