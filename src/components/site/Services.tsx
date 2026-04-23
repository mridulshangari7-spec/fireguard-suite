import { RefreshCw, Siren, Briefcase, Wrench, Flame, ShieldCheck } from "lucide-react";

const services = [
  {
    icon: RefreshCw,
    title: "Extinguisher Refilling",
    desc: "On-site refilling and pressure testing for ABC, CO₂, foam and dry-chemical extinguishers — all classes, all brands.",
  },
  {
    icon: Siren,
    title: "Smoke Detector Distribution",
    desc: "Authorised distributor for Apollo and Omex smoke detection systems. Supply, install and certify.",
  },
  {
    icon: Briefcase,
    title: "Emergency Tool Kits",
    desc: "Curated emergency kits for offices, factories and residential complexes — assembled to NBC India standards.",
  },
  {
    icon: Wrench,
    title: "Fire Fighting Contracting",
    desc: "End-to-end design, supply and installation of hydrant systems, sprinklers and hose reels for new buildings.",
  },
  {
    icon: Flame,
    title: "Equipment Supply",
    desc: "ISI-marked extinguishers, hoses, nozzles, hydrants and accessories from India's most trusted manufacturers.",
  },
  {
    icon: ShieldCheck,
    title: "AMC & Compliance",
    desc: "Annual maintenance contracts with documented inspections, ready for fire department audits.",
  },
];

export const Services = () => (
  <section id="services" className="py-28 bg-background">
    <div className="container">
      <div className="max-w-2xl">
        <div className="eyebrow">What we do</div>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold text-balance tracking-tight text-primary">
          Complete fire safety, under one roof.
        </h2>
        <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
          From a single extinguisher refill to a full hydrant system for a factory floor —
          Redkit handles every aspect of fire protection across Amritsar and Punjab.
        </p>
      </div>

      <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <div
            key={s.title}
            className="group relative bg-card rounded-2xl p-8 border border-border/70 shadow-float hover:border-primary/40 hover:shadow-elegant hover:-translate-y-1.5 transition-all duration-500 ease-out"
          >
            <div className="h-12 w-12 rounded-xl bg-accent border-2 border-primary/20 grid place-items-center mb-6 group-hover:bg-primary group-hover:border-primary group-hover:animate-icon-bounce transition-colors duration-300">
              <s.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
            </div>
            <h3 className="text-lg font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
