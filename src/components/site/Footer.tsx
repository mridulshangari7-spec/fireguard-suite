import { Flame } from "lucide-react";

export const Footer = () => (
  <footer className="bg-secondary text-secondary-foreground">
    <div className="container py-16 grid gap-10 md:grid-cols-4">
      <div className="md:col-span-2">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-primary grid place-items-center">
            <Flame className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg tracking-tight">Red<span className="text-primary">kit</span> Fire Safety Devices</span>
        </div>
        <p className="mt-4 text-sm text-secondary-foreground/70 max-w-sm leading-relaxed">
          A leading provider of fire extinguisher refilling, safety equipment and fire-fighting
          contracting — proudly serving Amritsar and Punjab since 2004.
        </p>
      </div>
      <div>
        <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider">Services</h4>
        <ul className="space-y-2 text-sm text-secondary-foreground/70">
          <li>Extinguisher Refilling</li>
          <li>Smoke Detector Supply</li>
          <li>Emergency Tool Kits</li>
          <li>Fire Fighting Contracting</li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider">Visit Us</h4>
        <ul className="space-y-2 text-sm text-secondary-foreground/70">
          <li>668 B-Block, G.T. Road</li>
          <li>New Amritsar Colony, Amritsar</li>
          <li>+91 98765 43210</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-white/10">
      <div className="container py-6 text-xs text-secondary-foreground/50 flex flex-col md:flex-row justify-between gap-2">
        <p>© {new Date().getFullYear()} Redkit Fire Safety Devices. All rights reserved.</p>
        <p>Established 2004 · Amritsar, Punjab</p>
      </div>
    </div>
  </footer>
);
