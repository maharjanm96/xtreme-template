"use client";

import React, { useState } from "react";
import { ArrowRight, ArrowUp } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#fafaf8] pt-20 pb-16 border-t border-black/[0.08] select-none">
      <div className="w-full max-w-[1700px] mx-auto px-6 sm:px-12 lg:px-16 xl:px-20 space-y-20">
        {/* Newsletter Subscription Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-16 border-b border-black/[0.08]">
          <div className="space-y-2">
            <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#15181e] tracking-tight">
              SPARK YOUR DAY.
            </h3>
            <p className="text-sm sm:text-base lg:text-lg text-[#15181e]/65 font-light">
              Stay fresh. Receive exclusive product releases and seasonal drops.
            </p>
          </div>

          <div className="w-full md:w-auto">
            {subscribed ? (
              <div className="text-sm font-semibold text-[#0066ff] bg-[#0066ff]/15 px-6 py-3.5 rounded-full shadow-xs">
                Thank you for subscribing! Welcome to the family.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-3 w-full max-w-lg">
                <input
                  type="email"
                  required
                  placeholder="Enter Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-3.5 bg-white border border-black/[0.12] rounded-full text-sm sm:text-base font-mono text-[#15181e] placeholder-[#15181e]/40 focus:outline-none focus:border-[#0066ff] shadow-2xs"
                />
                <button
                  type="submit"
                  className="px-8 py-3.5 rounded-full bg-[#0066ff] hover:bg-[#0052cc] text-white font-bold text-sm sm:text-base uppercase tracking-wider transition-all hover:scale-105 active:scale-95 shadow-md shadow-[#0066ff]/20 flex items-center gap-2"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 4-Column Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-sm sm:text-base">
          <div className="space-y-4">
            <h4 className="font-mono uppercase font-bold text-[#15181e] tracking-wider text-xs sm:text-sm">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-[#15181e]/75">
              <li><a href="#flavours" className="hover:text-[#0066ff] transition-colors">Flavours</a></li>
              <li><a href="#manifesto" className="hover:text-[#0066ff] transition-colors">About Us</a></li>
              <li><a href="#top-picks" className="hover:text-[#0066ff] transition-colors">Top Picks</a></li>
              <li><a href="#ingredients" className="hover:text-[#0066ff] transition-colors">Formula</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-mono uppercase font-bold text-[#15181e] tracking-wider text-xs sm:text-sm">
              Explore
            </h4>
            <ul className="space-y-2.5 text-[#15181e]/75">
              <li><a href="#flavours" className="hover:text-[#0066ff] transition-colors">Classic Volt</a></li>
              <li><a href="#flavours" className="hover:text-[#0066ff] transition-colors">Wild Strawberry</a></li>
              <li><a href="#flavours" className="hover:text-[#0066ff] transition-colors">Atomic Lime</a></li>
              <li><a href="#gallery" className="hover:text-[#0066ff] transition-colors">Visual Journal</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-mono uppercase font-bold text-[#15181e] tracking-wider text-xs sm:text-sm">
              Community
            </h4>
            <ul className="space-y-2.5 text-[#15181e]/75">
              <li><a href="#" className="hover:text-[#0066ff] transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-[#0066ff] transition-colors">Twitter / X</a></li>
              <li><a href="#" className="hover:text-[#0066ff] transition-colors">YouTube</a></li>
              <li><a href="#" className="hover:text-[#0066ff] transition-colors">TikTok</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-mono uppercase font-bold text-[#15181e] tracking-wider text-xs sm:text-sm">
              Support & Contact
            </h4>
            <ul className="space-y-2.5 text-[#15181e]/75">
              <li><a href="mailto:hello@xtreme-energy.com" className="font-semibold text-[#15181e] hover:text-[#0066ff] transition-colors">hello@xtreme-energy.com</a></li>
              <li><span className="text-[#15181e]/50">Available Mon-Fri 9AM-6PM</span></li>
              <li><a href="#" className="hover:text-[#0066ff] transition-colors">Store Locator</a></li>
              <li><a href="#" className="hover:text-[#0066ff] transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Giant Outlined Typography Running Edge-to-Edge */}
        <div className="py-8 text-center pointer-events-none select-none overflow-hidden">
          <div className="font-display text-[16vw] sm:text-[18vw] leading-none text-[#15181e]/[0.08] tracking-tighter whitespace-nowrap">
            XTREME ENERGY
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-black/[0.08] text-xs sm:text-sm font-mono text-[#15181e]/60">
          <div>
            © 2026 XTREME Energy Drink. All rights reserved. VITALIZE BODY AND MIND.
          </div>

          <div className="flex items-center gap-8">
            <span>#XTREMEENERGY</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-[#15181e] hover:text-[#0066ff] transition-colors font-semibold"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
