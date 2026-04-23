import { ShieldCheck, Award, Clock, Users } from "lucide-react";

const stats = [
  { icon: Award, label: "Established 2004", desc: "Two decades of trusted fire safety expertise in Amritsar." },
  { icon: ShieldCheck, label: "ISI-Certified Equipment", desc: "Only branded, certified extinguishers and detectors." },
  { icon: Clock, label: "Rapid Response", desc: "Same-day refilling and emergency support across the city." },
  { icon: Users, label: "Family Operated", desc: "A family-run business built on relationships, not transactions." },
];

export const About = () => (
  <section id="about" className="py-28 bg-muted/40">
    <div className="container grid lg:grid-cols-2 gap-16 items-center">
      <div>
        <div className="text-sm font-semibold text-primary uppercase tracking-wider">About Redkit</div>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold text-balance tracking-tight text-primary">
          Amritsar's trusted name in fire safety since 2004.
        </h2>
        <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
          Headquartered on G.T. Road, Redkit Fire Safety Devices has spent over twenty years
          equipping factories, hospitals, offices and homes across Punjab with the equipment
          and expertise to protect what matters most.
        </p>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          We're proud to be authorised distributors for leading brands including Apollo and Omex,
          and to maintain a refill workshop trusted by Amritsar's largest institutions.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-card border border-border rounded-2xl p-6 hover:shadow-card transition-shadow">
            <s.icon className="h-7 w-7 text-primary" />
            <div className="mt-4 font-semibold tracking-tight">{s.label}</div>
            <div className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{s.desc}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
