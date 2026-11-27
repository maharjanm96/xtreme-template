"use client";

import Image from "next/image";

export default function MasonryGallery() {
  return (
    <section id="gallery" className="w-full py-20 lg:py-28 bg-[#fafaf8]">
      <div className="w-full max-w-[1700px] mx-auto px-6 sm:px-12 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Typography */}
          <div className="lg:col-span-5 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-black/[0.08] text-xs sm:text-sm lg:text-base font-mono tracking-wider uppercase text-[#15181e]/85 shadow-2xs font-semibold">
              Natural Formulation
            </div>

            <div className="space-y-2">
              <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl text-[#15181e] tracking-tight leading-[0.92]">
                PURE ENERGY. <br />
                ZERO <br />
                COMPROMISES.
              </h2>
            </div>

            <p className="text-base sm:text-lg lg:text-xl text-[#15181e]/75 font-light leading-relaxed max-w-lg">
              Dive into our cold lineup of all-natural drinks. Formulated
              without synthetic taurine, without chemical preservatives, and
              without sugar crash.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="px-5 py-2 rounded-full bg-[#0066ff] text-white font-bold text-xs sm:text-sm lg:text-base uppercase tracking-wider shadow-sm">
                Classic Blue
              </span>
              <span className="px-5 py-2 rounded-full bg-[#ff2d78] text-white font-bold text-xs sm:text-sm lg:text-base uppercase tracking-wider shadow-sm">
                Strawberry Pink
              </span>
              <span className="px-5 py-2 rounded-full bg-[#bedb03] text-[#15181e] font-bold text-xs sm:text-sm lg:text-base uppercase tracking-wider shadow-sm">
                Lime Green
              </span>
            </div>

            <div className="pt-6 border-t border-black/[0.08] text-xs sm:text-sm font-mono text-[#15181e]/60 tracking-widest uppercase">
              EXCEPTIONAL QUALITY · HONEST FORMULATION
            </div>
          </div>

          {/* Right Column: Masonry Photography Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-5 sm:gap-6">
            {/* Image 1: Rooftop Friends */}
            <div className="relative h-64 sm:h-80 lg:h-96 rounded-3xl overflow-hidden shadow-xs border border-black/[0.06]">
              <Image
                src="/images/lifestyle_friends.jpg"
                alt="Friends enjoying cold drinks"
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Image 2: Can on Natural Rock */}
            <div className="relative h-64 sm:h-80 lg:h-96 rounded-3xl overflow-hidden shadow-xs border border-[#bedb03]/40">
              <Image
                src="/images/can_on_rock.jpg"
                alt="Can resting on natural rock slab"
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Image 3: Hands Toasting in Summer Sky */}
            <div className="relative h-64 sm:h-80 lg:h-96 rounded-3xl overflow-hidden shadow-xs border border-black/[0.06]">
              <Image
                src="/images/toast_hands_sky.jpg"
                alt="Hands toasting cold cans in sky"
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Image 4: Ice Splash Showcase */}
            <div className="relative h-64 sm:h-80 lg:h-96 rounded-3xl overflow-hidden shadow-xs border border-black/[0.06]">
              <Image
                src="/images/hero_energy_splash.jpg"
                alt="All 3 cans in cold sparkling water"
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
