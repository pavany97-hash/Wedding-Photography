"use client";

import { useState } from "react";
import { PACKAGE_TIERS } from "@/data/portfolio";
import { BookingSection } from "./BookingSection";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Navbar } from "./Navbar";
import { Packages } from "./Packages";
import { PortfolioGallery } from "./PortfolioGallery";
import { StudioStory } from "./StudioStory";
import { Testimonials } from "./Testimonials";

export function PortfolioExperience() {
  const [selectedPackage, setSelectedPackage] = useState<string>(
    PACKAGE_TIERS[1].name
  );

  const handleSelectPackageAndScroll = (packageName: string) => {
    setSelectedPackage(packageName);
    const target = document.getElementById("inquire");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0a0908] text-[#f5efe6]">
      <Navbar />
      <main>
        <Hero />
        <PortfolioGallery
          onInquireWithPackage={handleSelectPackageAndScroll}
        />
        <StudioStory />
        <Packages
          selectedPackage={selectedPackage}
          onSelectPackage={handleSelectPackageAndScroll}
        />
        <Testimonials />
        <BookingSection
          selectedPackage={selectedPackage}
          onPackageChange={setSelectedPackage}
        />
      </main>
      <Footer />
    </div>
  );
}
