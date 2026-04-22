import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";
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
    // TODO: wire to Lovable Cloud once enabled
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toast.success("Quote request received — we'll be in touch within 24h.");
    }, 700);
  };

  return (
    <section id="contact" className="py-24 bg-secondary text-secondary-foreground relative overflow-hidden">
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="container relative grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <div className="text-sm font-semibold text-primary uppercase tracking-wider">Get a quote</div>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-balance">
            Tell us about your site.
          </h2>
          <p className="mt-4 text-lg text-secondary-foreground/70 max-w-md">
            Free on-site assessment within 48 hours. No obligation, no pressure — just expert advice.
          </p>

          <div className="mt-10 space-y-5">
            {[
              { icon: Phone, label: "24/7 Emergency", value: "+1 (800) 555-FIRE" },
              { icon: Mail, label: "Email", value: "service@sentinelfire.co" },
              { icon: MapPin, label: "Service area", value: "Greater Metro Region" },
            ].map((c) => (
              <div key={c.label} className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-lg bg-white/10 grid place-items-center">
                  <c.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-secondary-foreground/50 uppercase tracking-wider">{c.label}</div>
                  <div className="font-medium">{c.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-background text-foreground rounded-2xl p-8 shadow-elegant">
          {submitted ? (
            <div className="text-center py-12">
              <div className="h-16 w-16 rounded-full bg-success/10 grid place-items-center mx-auto">
                <CheckCircle2 className="h-8 w-8 text-success" />
              </div>
              <h3 className="mt-6 text-2xl font-bold">Request received</h3>
              <p className="mt-2 text-muted-foreground">A specialist will contact you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <h3 className="text-2xl font-bold">Request a quote</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" name="company" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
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
                <Label htmlFor="message">Tell us about your needs</Label>
                <Textarea id="message" name="message" rows={4} required />
              </div>
              <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
                {loading ? "Sending..." : "Request Quote"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
