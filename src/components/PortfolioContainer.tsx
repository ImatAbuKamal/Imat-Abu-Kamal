
"use client";

import { useState } from "react";
import Navigation from "@/components/sections/Navigation";
import HeroCarousel from "@/components/sections/HeroCarousel";
import AboutSection from "@/components/sections/AboutSection";
import GallerySection from "@/components/sections/GallerySection";
import ContactSection from "@/components/sections/ContactSection";
import RegistrationForm from "@/components/sections/RegistrationForm";
import Footer from "@/components/sections/Footer";
import { PortfolioResponse } from "@/types";

interface PortfolioContainerProps {
  data: PortfolioResponse;
}

export default function PortfolioContainer({ data }: PortfolioContainerProps) {
  const [showForm, setShowForm] = useState(false);

  const handleRegisterClick = () => {
    setShowForm(true);
    // Use a small timeout to ensure the element is rendered before scrolling
    setTimeout(() => {
      const element = document.getElementById("register");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    // Optional: scroll back to top or previous section
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="relative bg-background">
      <Navigation onRegisterClick={handleRegisterClick} />
      
      <HeroCarousel items={data.carousel} />
      
      <div className="space-y-0">
        <AboutSection data={data.about} />
        <GallerySection items={data.gallery} />
        
        {showForm && (
          <div className="animate-in fade-in slide-in-from-bottom-10 duration-700">
            <RegistrationForm onClose={handleCloseForm} />
          </div>
        )}
        
        <ContactSection data={data.contact} />
      </div>

      <Footer data={data.footer} />
    </main>
  );
}
