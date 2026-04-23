import certificate from "@/assets/zed-bronze-certificate.jpeg";
import { ShieldCheck, BadgeCheck, Landmark } from "lucide-react";

const trustFacts = [
  {
    icon: Landmark,
    title: "Ministry of MSME Recognised",
    desc: "Awarded under the Government of India's Zero Defect Zero Effect (ZED) scheme.",
  },
  {
    icon: BadgeCheck,
    title: "Udyam Registered",
    desc: "UDYAM-PB-01-0071645 — verified manufacturer of fire safety equipment since 2004.",
  },
  {
    icon: ShieldCheck,
    title: "ISO 9001:2015 Manufacturer",
    desc: "Quality-managed production of ABC powder extinguishers and fire-fighting equipment.",
  },
];

export const Certification = () => (
  <section id="certification" className="py-32 bg-muted/40 border-y border-border/60">
    <div className="container">
      {/* Centered header */}
      <div className="max-w-3xl mx-auto text-center">
        <div className="eyebrow">Certified & Trusted</div>
        <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-balance tracking-[-0.03em] text-primary">
          Government Authorized & Certified.
        </h2>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
          Redkit Fire Safety Devices is officially recognised under India's MSME Sustainable (ZED)
          Certification Scheme — a verified mark of manufacturing quality and trust.
        </p>
      </div>

      {/* Hero certificate — full-width feature */}
      <div className="mt-16 max-w-4xl mx-auto">
        <div className="relative rounded-3xl bg-background border-4 border-primary p-3 sm:p-6 shadow-elegant">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-[0.18em] px-5 py-1.5 rounded-full shadow-red whitespace-nowrap">
            Seal of Quality
          </div>
          <img
            src={certificate}
            alt="ZED Bronze Certificate awarded to Redkit Fire Safety Devices by Ministry of MSME, Government of India"
            loading="lazy"
            className="w-full h-auto rounded-2xl bg-white"
          />
        </div>
      </div>

      {/* Trust facts row */}
      <div className="mt-12 grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
        {trustFacts.map((t) => (
          <div
            key={t.title}
            className="flex items-start gap-4 p-6 rounded-2xl border border-border/70 bg-background shadow-float hover:border-primary/40 hover:-translate-y-1 transition-all duration-500"
          >
            <div className="h-11 w-11 rounded-xl bg-primary grid place-items-center shrink-0">
              <t.icon className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <div className="font-semibold tracking-tight">{t.title}</div>
              <div className="text-sm text-muted-foreground mt-1 leading-relaxed">{t.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
