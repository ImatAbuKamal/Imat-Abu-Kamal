
import Navigation from "@/components/sections/Navigation";
import HeroCarousel from "@/components/sections/HeroCarousel";
import AboutSection from "@/components/sections/AboutSection";
import GallerySection from "@/components/sections/GallerySection";
import ContactSection from "@/components/sections/ContactSection";
import RegistrationForm from "@/components/sections/RegistrationForm";
import Footer from "@/components/sections/Footer";
import { fetchPortfolioData } from "@/lib/api";

export default async function Home() {
  let data;
  try {
    data = await fetchPortfolioData();
  } catch (err) {
    console.error("Error fetching portfolio data:", err);
    // Return a minimal fallback or an error view
    return (
      <div className="min-h-screen flex items-center justify-center p-10 text-center">
        <div>
          <h1 className="text-2xl font-bold mb-4">Connection Failed</h1>
          <p className="text-muted-foreground">We couldn't reach the backend server. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <main className="relative bg-background">
      <Navigation />
      
      {/* Sections */}
      <HeroCarousel items={data.carousel} />
      
      <div className="space-y-0">
        <AboutSection data={data.about} />
        <GallerySection items={data.gallery} />
        <RegistrationForm />
        <ContactSection data={data.contact} />
      </div>

      <Footer data={data.footer} />
    </main>
  );
}
