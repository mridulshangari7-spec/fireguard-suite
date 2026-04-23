import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin, CheckCircle2, MessageCircle } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  company: z.string().trim().max(100).optional(),
  phone: z.string().trim().max(30).optional(),
  message: z.string().trim().min(1, "Message required").max(1000),
});

const ADDRESS = "668, B-Block, New Amritsar Colony, G.T. Road, Amritsar (Punjab)";
const MAP_QUERY = "Redkit Fire Safety Devices, 668 B-Block, New Amritsar Colony, G.T. Road, Amritsar, Punjab";
const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;
const WHATSAPP = "https://wa.me/919878225225";

export const QuoteForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const result = schema.safeParse(Object.fromEntries(fd.entries()));
    if (!result.success) {
      toast.error(result.error.errors[0].message);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toast.success("Quote request received — we'll be in touch within 24h.");
    }, 700);
  };

  return (
    <section id="contact" className="py-28 bg-background">
      <div className="container">
        <div className="max-w-2xl">
          <div className="eyebrow">Get in touch</div>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-balance tracking-tight text-primary">
            Visit our G.T. Road workshop.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            Walk in for a refill, or send us a message — our team responds within one business day.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-5 gap-8 items-start">
          {/* Contact details + map */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl overflow-hidden border border-border shadow-card aspect-[4/3]">
              <iframe
                title="Redkit Fire Safety Devices — Amritsar"
                src={MAP_EMBED}
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="space-y-4">
              {[
                { icon: MapPin, label: "Workshop", value: ADDRESS, href: MAP_LINK },
                { icon: Phone, label: "Call us", value: "+91 98782 25225", href: "tel:+919878225225" },
                { icon: Phone, label: "Alt. phone", value: "+91 98158 03736", href: "tel:+919815803736" },
                { icon: MessageCircle, label: "WhatsApp", value: "Chat with our team", href: WHATSAPP },
                { icon: Mail, label: "Email", value: "mailredkit@gmail.com", href: "mailto:mailredkit@gmail.com" },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary/30 hover:shadow-card transition-all"
                >
                  <div className="h-10 w-10 rounded-lg bg-accent grid place-items-center shrink-0">
                    <c.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{c.label}</div>
                    <div className="font-medium text-foreground mt-0.5">{c.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-card rounded-2xl p-8 md:p-10 shadow-elegant border border-border">
            {submitted ? (
              <div className="text-center py-12">
                <div className="h-16 w-16 rounded-full bg-success/10 grid place-items-center mx-auto">
                  <CheckCircle2 className="h-8 w-8 text-success" />
                </div>
                <h3 className="mt-6 text-2xl font-bold tracking-tight">Request received</h3>
                <p className="mt-2 text-muted-foreground">A specialist will contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <h3 className="text-2xl font-bold tracking-tight">Request a quote</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input id="company" name="company" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" name="phone" type="tel" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">How can we help?</Label>
                  <Textarea id="message" name="message" rows={4} required placeholder="e.g. Refill 10 ABC extinguishers at our factory" />
                </div>
                <Button type="submit" variant="hero" size="lg" className="w-full rounded-full" disabled={loading}>
                  {loading ? "Sending..." : "Request Quote"}
                </Button>
                <p className="text-xs text-muted-foreground text-center pb-16 sm:pb-0">We respond within one business day.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
