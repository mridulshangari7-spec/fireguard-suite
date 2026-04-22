import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";
import hero from "@/assets/hero-extinguisher.jpg";

const WHATSAPP = "https://wa.me/919876543210?text=Hi%20Redkit%2C%20I%27d%20like%20a%20quote%20for%20fire%20safety%20equipment.";

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-background pt-24">
      {/* Soft accent halo */}
      <div className="absolute -top-40 -right-40 h-[36rem] w-[36rem] rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-primary/5 blur-3xl" />

      <div className="container relative z-10 grid lg:grid-cols-12 gap-12 items-center py-16">
        <div className="lg:col-span-7 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent border border-primary/10 text-accent-foreground text-xs font-medium mb-7">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-ring" />
            Established 2004 · Amritsar, Punjab
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground text-balance leading-[1.02] tracking-tight">
            Protecting Amritsar,
            <br />
            <span className="text-primary">one safeguard at a time.</span>
          </h1>

          <p className="mt-7 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            Redkit Fire Safety Devices is a leading provider of fire extinguisher refilling,
            safety equipment and fire-fighting contracting — trusted across Punjab for over two decades.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Button asChild variant="hero" size="xl">
              <a href="#contact">
                Request a Quote <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="outline" size="xl">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <MessageCircle /> WhatsApp Support
              </a>
            </Button>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-8 max-w-lg">
            {[
              { v: "20+", l: "Years serving Punjab" },
              { v: "1,500+", l: "Sites protected" },
              { v: "24/7", l: "Emergency support" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">{s.v}</div>
                <div className="text-xs text-muted-foreground mt-1.5">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 relative hidden lg:block animate-fade-in">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-[2rem] blur-2xl" />
          <div className="relative rounded-[2rem] overflow-hidden shadow-elegant border border-border bg-card">
            <img
              src={hero}
              alt="Redkit Fire Safety Devices — professional extinguishers"
              width={900}
              height={1100}
              className="w-full h-[560px] object-cover"
            />
            <div className="absolute bottom-5 left-5 right-5 bg-background/90 backdrop-blur-md rounded-xl p-4 border border-border flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
              <div className="text-xs text-foreground">
                <span className="font-semibold">ISI-marked equipment</span> · Apollo & Omex authorised distributor
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
