import { useState, useEffect } from "react";
import NavBar from "@/components/nav-bar";
import HeroCarousel from "@/components/hero-carousel";
import UtilityBar from "@/components/utility-bar";
import NewsSection from "@/components/news-section";
import SportsSection from "@/components/sports-section";
import OpinionSection from "@/components/opinion-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <NavBar />
      <main className="flex-grow flex flex-col">
        <HeroCarousel />
        <UtilityBar />
        <div className="container mx-auto px-4 md:px-6 lg:px-8 py-12 flex flex-col gap-16 md:gap-24">
          <NewsSection />
          <SportsSection />
          <OpinionSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
