import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, ShieldCheck, Star } from "lucide-react";
import productLineup from "@/assets/product-lineup.jpeg";

const WHATSAPP = "https://wa.me/919878225225?text=Hi%20Redkit%2C%20I%27d%20like%20a%20quote%20for%20fire%20safety%20equipment.";

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-background pt-28">
      {/* Soft red halos */}
      <div className="absolute -top-40 -right-40 h-[36rem] w-[36rem] rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-primary/5 blur-3xl" />

      <div className="container relative z-10 grid lg:grid-cols-12 gap-12 items-center py-16">
        <div className="lg:col-span-7 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent border border-primary/20 text-accent-foreground text-xs font-medium mb-7">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-ring" />
            Established 2004 · Amritsar, Punjab
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-foreground text-balance leading-[0.95] tracking-[-0.035em]">
            Protecting Amritsar,
            <br />
            <span className="text-primary">one safeguard at a time.</span>
          </h1>

          <p className="mt-7 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            Redkit Fire Safety Devices — a leading manufacturer & distributor of fire extinguishers,
            refilling and fire-fighting contracting. <span className="font-semibold text-foreground">Vision is Safety. We Deliver Quality.</span>
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Button asChild variant="hero" size="xl" className="rounded-full">
              <a href="#contact">
                Request a Quote <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="outline" size="xl" className="rounded-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <MessageCircle /> WhatsApp Support
              </a>
            </Button>
          </div>

          <div className="mt-10 flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <span><span className="font-semibold text-foreground">5.0 rating</span> on Justdial · trusted across Punjab</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 border-t border-border/60 max-w-lg">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Trusted by</span>
              {["Hotels", "Schools", "Hospitals", "Factories", "Retail"].map((t) => (
                <span key={t} className="text-xs font-semibold text-foreground/70 tracking-tight">{t}</span>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-8 max-w-lg">
            {[
              { v: "20+", l: "Years in business" },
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
          <div className="absolute -inset-6 bg-gradient-to-tr from-primary/10 via-transparent to-primary/5 rounded-[2.5rem] blur-2xl" />
          <div className="relative rounded-[2rem] overflow-hidden glass-panel shadow-float">
            <img
              src={productLineup}
              alt="Redkit ABC powder fire extinguishers — full product lineup"
              width={900}
              height={1100}
              className="w-full h-[560px] object-contain p-8 product-blend"
            />
            <div className="absolute bottom-5 left-5 right-5 glass-panel rounded-xl p-4 flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
              <div className="text-xs text-foreground">
                <span className="font-semibold">ISI-marked & ZED Bronze Certified</span> · Manufactured in India
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
