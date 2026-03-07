
"use client";

import { useState } from "react";
import Navigation from "@/components/sections/Navigation";
import HeroCarousel from "@/components/sections/HeroCarousel";
import AboutSection from "@/components/sections/AboutSection";
import GallerySection from "@/components/sections/GallerySection";
import ContactSection from "@/components/sections/ContactSection";
import RegistrationForm from "@/components/sections/RegistrationForm";
import Footer from "@/components/sections/Footer";
import BackToTop from "@/components/BackToTop";
import { PortfolioResponse } from "@/types";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";

interface PortfolioContainerProps {
  data: PortfolioResponse;
}

export default function PortfolioContainer({ data }: PortfolioContainerProps) {
  const [showForm, setShowForm] = useState(false);

  const handleRegisterClick = () => {
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
  };

  return (
    <main className="relative bg-background">
      <Navigation brandName={data.about.title} onRegisterClick={handleRegisterClick} />
      
      <HeroCarousel items={data.carousel} />
      
      <div className="space-y-0">
        <AboutSection data={data.about} />
        <GallerySection items={data.gallery} />
        <ContactSection data={data.contact} />
      </div>

      <Footer brandName={data.about.title} data={data.footer} />
      
      <BackToTop />

      {/* Registration Form Modal */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-2xl p-0 overflow-hidden border-none bg-transparent shadow-none">
          <VisuallyHidden.Root>
            <DialogTitle>Registration Form</DialogTitle>
          </VisuallyHidden.Root>
          <div className="max-h-[90vh] overflow-y-auto rounded-3xl">
            <RegistrationForm onClose={handleCloseForm} />
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
