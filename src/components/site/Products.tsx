import lineup from "@/assets/product-lineup.jpeg";
import abc2kg from "@/assets/product-abc-2kg.jpeg";
import armour from "@/assets/product-powder-armour.jpeg";
import redkit from "@/assets/product-powder-redkit.jpeg";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const WHATSAPP = (txt: string) =>
  `https://wa.me/919878225225?text=${encodeURIComponent(`Hi Redkit, I'd like a quote for: ${txt}`)}`;

const products = [
  {
    img: redkit,
    title: "Redkit ABC Powder Extinguisher",
    tag: "Made in India · ISI marked",
    desc: "Multi-purpose ABC dry-chemical powder extinguisher suitable for Class A, B, C and electrical fires. Manufactured in-house under ISO 9001:2015.",
  },
  {
    img: armour,
    title: "Fire Armour Powder — 3 Year Warranty",
    tag: "CE certified · IS 15683",
    desc: "Premium powder extinguisher with 3-year warranty, tested to 35 bar. Ideal for offices, retail and residential complexes.",
  },
  {
    img: abc2kg,
    title: "ABC 2kg Compact Extinguisher",
    tag: "2kg · Fire rating 1A·21B",
    desc: "Compact, vehicle-grade extinguisher. Lightweight stored-pressure design — perfect for cars, kitchens and small offices.",
  },
  {
    img: lineup,
    title: "Full Capacity Range — 1kg to 9kg",
    tag: "Bulk supply available",
    desc: "Complete capacity lineup for industrial, institutional and commercial buyers. Volume pricing and AMC available.",
  },
];

export const Products = () => (
  <section id="products" className="py-28 bg-background">
    <div className="container">
      <div className="max-w-2xl">
        <div className="eyebrow">Our Products</div>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold text-balance tracking-tight text-primary">
          Engineered for reliability.
        </h2>
        <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
          Every Redkit extinguisher is built and pressure-tested in our own facility — so what you
          mount on the wall is what we'd trust in our own home.
        </p>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <div
            key={p.title}
            className="group relative bg-card rounded-2xl border border-border/70 overflow-hidden shadow-float hover:-translate-y-1 hover:shadow-elegant transition-all duration-500"
          >
            <div className="aspect-[3/4] overflow-hidden bg-white relative flex items-center justify-center">
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                className="max-w-full max-h-full object-contain p-8 product-blend group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-6 border-t border-border/70">
              <div className="eyebrow text-[10px]">{p.tag}</div>
              <h3 className="mt-2 font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3">{p.desc}</p>
              <Button asChild variant="hero" size="sm" className="mt-5 w-full rounded-full">
                <a href={WHATSAPP(p.title)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle /> Get a Quote
                </a>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
