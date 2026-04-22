import { Flame } from "lucide-react";

export const Footer = () => (
  <footer className="bg-secondary text-secondary-foreground">
    <div className="container py-16 grid gap-10 md:grid-cols-4">
      <div className="md:col-span-2">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-gradient-red grid place-items-center">
            <Flame className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg">Sentinel<span className="text-primary">Fire</span></span>
        </div>
        <p className="mt-4 text-sm text-secondary-foreground/70 max-w-sm">
          Certified fire safety solutions — installation, maintenance and compliance for businesses that take protection seriously.
        </p>
      </div>
      <div>
        <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider">Services</h4>
        <ul className="space-y-2 text-sm text-secondary-foreground/70">
          <li>Equipment Installation</li>
          <li>Annual Maintenance</li>
          <li>Extinguisher Refills</li>
          <li>Compliance Audits</li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider">Contact</h4>
        <ul className="space-y-2 text-sm text-secondary-foreground/70">
          <li>24/7 Emergency Line</li>
          <li>+1 (800) 555-FIRE</li>
          <li>service@sentinelfire.co</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-white/10">
      <div className="container py-6 text-xs text-secondary-foreground/50 flex flex-col md:flex-row justify-between gap-2">
        <p>© {new Date().getFullYear()} SentinelFire. All rights reserved.</p>
        <p>Licensed & Insured · NFPA Certified Technicians</p>
      </div>
    </div>
  </footer>
);
