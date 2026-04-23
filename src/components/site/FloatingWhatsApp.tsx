import { MessageCircle } from "lucide-react";

const WHATSAPP =
  "https://wa.me/919878225225?text=Hi%20Redkit%2C%20I%27d%20like%20a%20quote%20for%20your%20fire%20safety%20products.";

export const FloatingWhatsApp = () => (
  <a
    href={WHATSAPP}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Get a Quote on WhatsApp"
    className="fixed bottom-5 right-5 z-50 group inline-flex items-center gap-2 pl-4 pr-5 py-3.5 rounded-full bg-primary text-primary-foreground shadow-red hover:shadow-[0_25px_60px_-15px_hsl(var(--primary)/0.7)] hover:-translate-y-0.5 transition-all duration-300"
  >
    <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/15">
      <span className="absolute inset-0 rounded-full animate-pulse-ring" />
      <MessageCircle className="h-5 w-5" />
    </span>
    <span className="text-sm font-semibold tracking-tight">Get a Quote</span>
  </a>
);
