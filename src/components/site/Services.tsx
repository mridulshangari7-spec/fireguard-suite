import { Wrench, Flame, RefreshCw, ClipboardCheck } from "lucide-react";

const services = [
  {
    icon: Flame,
    title: "Installation",
    desc: "Code-compliant installation of extinguishers, hoses, sprinklers and alarm systems by NFPA-certified technicians.",
  },
  {
    icon: Wrench,
    title: "Maintenance",
    desc: "Scheduled inspections that keep your equipment audit-ready and your insurance premiums low.",
  },
  {
    icon: RefreshCw,
    title: "Refills & Recharge",
    desc: "On-site refilling for all extinguisher classes — ABC, CO₂, foam and dry chemical.",
  },
  {
    icon: ClipboardCheck,
    title: "Compliance Audits",
    desc: "Documented audits with digital certificates accessible 24/7 from your client portal.",
  },
];

export const Services = () => (
  <section id="services" className="py-24 bg-gradient-subtle">
    <div className="container">
      <div className="max-w-2xl">
        <div className="text-sm font-semibold text-primary uppercase tracking-wider">What we do</div>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold text-balance">
          A full lifecycle of fire protection.
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          From the first installation to the next inspection, we handle every detail so your team can focus on the work.
        </p>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <div
            key={s.title}
            className="group relative bg-card rounded-2xl p-7 border border-border shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all duration-500"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="h-12 w-12 rounded-xl bg-accent grid place-items-center mb-5 group-hover:bg-gradient-red transition-all">
              <s.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
            </div>
            <h3 className="text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
