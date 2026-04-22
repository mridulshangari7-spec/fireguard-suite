import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { About } from "@/components/site/About";
import { QuoteForm } from "@/components/site/QuoteForm";
import { Footer } from "@/components/site/Footer";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Redkit Fire Safety Devices — Amritsar | Extinguisher Refilling & Safety Equipment";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement("meta");
      m.setAttribute("name", "description");
      document.head.appendChild(m);
      return m;
    })();
    meta.setAttribute("content", "Redkit Fire Safety Devices, Amritsar — leading provider of fire extinguisher refilling, Apollo & Omex smoke detectors, emergency kits and fire-fighting contracting since 2004.");
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <QuoteForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
