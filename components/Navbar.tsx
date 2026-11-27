"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Flavours", href: "#flavours" },
    { name: "About", href: "#manifesto" },
    { name: "Top Picks", href: "#top-picks" },
    { name: "Ingredients", href: "#ingredients" },
    { name: "Gallery", href: "#gallery" },
  ];

  const handleScrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Top Clean Announcement Bar - 36px */}
      <div className="w-full h-9 bg-[#0066ff] text-white text-xs sm:text-sm font-semibold tracking-widest uppercase flex items-center justify-center px-4 select-none shadow-xs">
        <span>
          Pure Green Coffee Caffeine · 1,000mg Taurine · Zero Sugar · 100%
          Recyclable Aluminum
        </span>
      </div>

      {/* Main Header - Full Width Sticky: h-16 (64px) on mobile, h-20 (80px) on desktop */}
      <header
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 w-full h-16 lg:h-20 flex items-center ${
          scrolled
            ? "bg-[#fafaf8]/95 backdrop-blur-md border-b border-black/[0.08] shadow-sm"
            : "bg-[#fafaf8]"
        }`}
      >
        <div className="w-full px-6 sm:px-12 lg:px-16 xl:px-20">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group flex items-center gap-2 select-none"
            >
              <span className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-wide text-[#15181e]">
                XTREME
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-7 lg:gap-10 xl:gap-14">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollTo(link.href);
                  }}
                  className="text-xs sm:text-sm lg:text-base font-semibold uppercase tracking-wider text-[#15181e]/75 hover:text-[#0066ff] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Right Action CTA */}
            <div className="hidden sm:flex items-center gap-4">
              <a
                href="#flavours"
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollTo("#flavours");
                }}
                className="inline-flex items-center gap-2.5 px-6 lg:px-8 py-2.5 lg:py-3 rounded-full bg-[#0066ff] hover:bg-[#0052cc] text-white text-xs sm:text-sm lg:text-base font-semibold uppercase tracking-wider transition-all hover:scale-105 active:scale-95 shadow-md shadow-[#0066ff]/20"
              >
                <span>Explore Lineup</span>
                <ArrowRight className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#15181e] rounded-lg hover:bg-black/[0.04]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Dropdown */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-2 pt-3 pb-3 border-t border-black/[0.08] space-y-2.5 bg-[#fafaf8] animate-in fade-in">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollTo(link.href);
                  }}
                  className="block px-3 py-2 text-base font-semibold text-[#15181e]/85 hover:text-[#0066ff] rounded-lg hover:bg-black/[0.04]"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2">
                <a
                  href="#flavours"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollTo("#flavours");
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0066ff] text-white text-sm font-semibold uppercase tracking-wider"
                >
                  <span>Explore Lineup</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
