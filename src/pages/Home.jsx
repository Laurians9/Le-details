import React from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import ServicesSection from "../components/ServicesSection";
import PortfolioSection from "../components/PortfolioSection";
import PricingSection from "../components/PricingSection";
import AboutSection from "../components/AboutSection";
import FreeInspectionBanner from "../components/FreeInspectionBanner";
import BookingSection from "../components/BookingSection";
import FooterSection from "../components/FooterSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <div className="micro-line w-full" />
      <ServicesSection />
      <div className="micro-line w-full" />
      <FreeInspectionBanner />
      <div className="micro-line w-full" />
      <PricingSection />
      <div className="micro-line w-full" />
      <PortfolioSection />
      <div className="micro-line w-full" />
      <AboutSection />
      <div className="micro-line w-full" />
      <BookingSection />
      <div className="micro-line w-full" />
      <FooterSection />
    </div>
  );
}
