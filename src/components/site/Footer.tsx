import logo from "@/assets/redkit-logo.jpeg";

export const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container py-16 grid gap-10 md:grid-cols-4">
      <div className="md:col-span-2">
        <div className="inline-block bg-white rounded-xl p-3">
          <img src={logo} alt="Redkit Fire Safety Devices" className="h-12 w-auto object-contain" />
        </div>
        <p className="mt-5 text-sm text-primary-foreground/85 max-w-sm leading-relaxed">
          A leading manufacturer of fire extinguishers and provider of refilling, safety equipment
          and fire-fighting contracting — proudly serving Amritsar and Punjab since 2004.
        </p>
        <p className="mt-4 text-xs text-primary-foreground/70 italic">
          "Vision is Safety… We Deliver Quality…"
        </p>
      </div>
      <div>
        <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider">Services</h4>
        <ul className="space-y-2 text-sm text-primary-foreground/85">
          <li>Extinguisher Refilling</li>
          <li>Smoke Detector Supply</li>
          <li>Emergency Tool Kits</li>
          <li>Fire Fighting Contracting</li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider">Visit Us</h4>
        <ul className="space-y-2 text-sm text-primary-foreground/85">
          <li>668, B-Block, New Amritsar Colony</li>
          <li>G.T. Road, Amritsar (Punjab)</li>
          <li>+91 98782 25225 · +91 98158 03736</li>
          <li>mailredkit@gmail.com</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-primary-foreground/20">
      <div className="container py-6 text-xs text-primary-foreground/70 flex flex-col md:flex-row justify-between gap-2">
        <p>© {new Date().getFullYear()} Redkit Fire Safety Devices. All rights reserved.</p>
        <p>Established 2004 · Amritsar, Punjab · ZED Bronze Certified</p>
      </div>
    </div>
  </footer>
);
