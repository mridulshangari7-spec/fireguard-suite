import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import logo from "@/assets/redkit-logo.jpeg";

const links = [
  { to: "/#home", label: "Home", hash: "#home" },
  { to: "/#services", label: "Services", hash: "#services" },
  { to: "/#products", label: "Products", hash: "#products" },
  { to: "/#about", label: "About", hash: "#about" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const sections = ["home", "services", "products", "about", "contact"];
      const cur = sections.find((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top <= 120 && r.bottom >= 120;
      });
      if (cur) setActiveHash(`#${cur}`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-background",
      scrolled ? "border-b border-border shadow-sm" : "border-b border-transparent"
    )}>
      <div className="container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group" aria-label="Redkit Fire Safety Devices">
          <img
            src={logo}
            alt="Redkit Fire Safety Devices"
            className="h-12 md:h-14 w-auto object-contain"
            loading="eager"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => {
            const active = pathname === "/" && activeHash === l.hash;
            return (
              <a
                key={l.to}
                href={l.to}
                className={cn(
                  "text-sm font-medium transition-colors",
                  active ? "text-primary" : "text-foreground/70 hover:text-primary"
                )}
              >
                {l.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button asChild variant="ghost" size="sm">
            <Link to="/portal">Client Login</Link>
          </Button>
          <Button asChild variant="hero" size="sm">
            <a href="/#contact">Request a Quote</a>
          </Button>
        </div>

        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="container py-4 flex flex-col gap-3">
            {links.map((l) => (
              <a key={l.to} href={l.to} onClick={() => setOpen(false)} className="py-2 text-foreground">
                {l.label}
              </a>
            ))}
            <Button asChild variant="outline"><Link to="/portal">Client Login</Link></Button>
            <Button asChild variant="hero"><a href="/#contact">Request a Quote</a></Button>
          </div>
        </div>
      )}
    </header>
  );
};
