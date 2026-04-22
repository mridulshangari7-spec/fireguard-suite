import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck } from "lucide-react";
import hero from "@/assets/hero-extinguisher.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-hero">
      <img
        src={hero}
        alt="Professional fire extinguisher in a modern facility"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover opacity-60 mix-blend-luminosity"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/85 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent" />

      <div className="container relative z-10 pt-32 pb-20">
        <div className="max-w-2xl animate-fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-xs font-medium mb-6">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse-ring" />
            NFPA Certified · 24/7 Emergency Response
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white text-balance leading-[1.05]">
            Fire safety,
            <br />
            <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              engineered for trust.
            </span>
          </h1>

          <p className="mt-6 text-lg text-white/70 max-w-xl leading-relaxed">
            Installation, inspection and maintenance of life-saving fire equipment.
            Protecting businesses across the region with certified expertise since 1998.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Button asChild variant="hero" size="xl">
              <a href="#contact">
                Request a Quote <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="heroOutline" size="xl">
              <a href="#services">Our Services</a>
            </Button>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { v: "25+", l: "Years experience" },
              { v: "2,400+", l: "Sites protected" },
              { v: "100%", l: "Compliance rate" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-3xl font-bold text-white">{s.v}</div>
                <div className="text-xs text-white/60 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 hidden lg:flex items-center gap-2 text-white/60 text-xs">
        <ShieldCheck className="h-4 w-4 text-primary" />
        Certified · Insured · Audited annually
      </div>
    </section>
  );
};
