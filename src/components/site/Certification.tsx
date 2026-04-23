import certificate from "@/assets/zed-bronze-certificate.jpeg";
import { ShieldCheck, BadgeCheck, Landmark } from "lucide-react";

export const Certification = () => (
  <section id="certification" className="py-28 bg-background">
    <div className="container">
      <div className="max-w-2xl">
        <div className="text-sm font-semibold text-primary uppercase tracking-wider">Certified & Trusted</div>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold text-balance tracking-tight text-primary">
          Government Authorized & Certified.
        </h2>
        <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
          Redkit Fire Safety Devices is officially recognised under India's MSME Sustainable (ZED)
          Certification Scheme — a mark of verified manufacturing quality and trust.
        </p>
      </div>

      <div className="mt-14 grid lg:grid-cols-5 gap-10 items-center">
        {/* Trust box */}
        <div className="lg:col-span-3">
          <div className="relative rounded-3xl bg-muted/30 border-4 border-primary p-3 sm:p-6 shadow-elegant">
            <div className="absolute -top-4 left-6 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full shadow-red">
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

        {/* Trust facts */}
        <div className="lg:col-span-2 space-y-5">
          {[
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
          ].map((t) => (
            <div key={t.title} className="flex items-start gap-4 p-5 rounded-2xl border-2 border-border hover:border-primary transition-colors bg-card">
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
    </div>
  </section>
);
