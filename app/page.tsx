"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ManifestoBanner from "@/components/ManifestoBanner";
import FeaturedProducts from "@/components/FeaturedProducts";
import TopPickSection from "@/components/TopPickSection";
import FreshIngredients from "@/components/FreshIngredients";
import MasonryGallery from "@/components/MasonryGallery";
import BannerCallout from "@/components/BannerCallout";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-[#fafaf8] text-[#15181e] selection:bg-[#0066ff] selection:text-white overflow-x-clip">
      {/* Navigation */}
      <Navbar />

      {/* Main Hero: Full Width */}
      <Hero />

      {/* Editorial Manifesto Banner: Full Width */}
      <ManifestoBanner />

      {/* Featured Products: Full Width */}
      <FeaturedProducts />

      {/* Top Pick Feature: Lime Section with Lime Accents, Full Width */}
      <TopPickSection />

      {/* Clean Ingredients Split Section: Full Width */}
      <FreshIngredients />

      {/* Editorial Masonry Photo Gallery: Full Width */}
      <MasonryGallery />

      {/* Full-Width Lifestyle Callout Banner */}
      <BannerCallout />

      {/* Clean Footer: Full Width */}
      <Footer />
    </main>
  );
}
