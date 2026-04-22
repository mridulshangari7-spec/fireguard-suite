import { ShieldCheck, Award, Clock, Users } from "lucide-react";

const stats = [
  { icon: ShieldCheck, label: "NFPA Certified", desc: "Every technician holds active national certification." },
  { icon: Award, label: "Licensed & Insured", desc: "Fully bonded with $5M liability coverage." },
  { icon: Clock, label: "24/7 Response", desc: "Emergency service across the metro region." },
  { icon: Users, label: "Family Operated", desc: "Three generations of fire safety expertise." },
];

export const About = () => (
  <section id="about" className="py-24">
    <div className="container grid lg:grid-cols-2 gap-16 items-center">
      <div>
        <div className="text-sm font-semibold text-primary uppercase tracking-wider">Why SentinelFire</div>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold text-balance">
          Trusted by businesses that can't afford to fail.
        </h2>
        <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
          From hospitals to data centers, restaurants to manufacturing plants — we've built a reputation on
          rigorous standards, transparent reporting, and a digital-first approach to compliance.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-card border border-border rounded-2xl p-6 shadow-card">
            <s.icon className="h-7 w-7 text-primary" />
            <div className="mt-4 font-semibold">{s.label}</div>
            <div className="text-sm text-muted-foreground mt-1">{s.desc}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
