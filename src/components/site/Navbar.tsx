import { Link, useLocation } from "react-router-dom";
import { Flame, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { to: "/#services", label: "Services" },
  { to: "/#about", label: "About" },
  { to: "/#contact", label: "Contact" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onLanding = pathname === "/";

  return (
    <header className={cn(
      "fixed top-0 inset-x-0 z-50 transition-all",
      onLanding ? "bg-transparent" : "bg-background/80 backdrop-blur border-b border-border"
    )}>
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="h-9 w-9 rounded-lg bg-gradient-red grid place-items-center shadow-red">
            <Flame className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className={cn("font-bold text-lg tracking-tight", onLanding ? "text-white" : "text-foreground")}>
            Sentinel<span className="text-primary">Fire</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.to}
              href={l.to}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                onLanding ? "text-white/80" : "text-muted-foreground"
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button asChild variant={onLanding ? "heroOutline" : "ghost"} size="sm">
            <Link to="/portal">Client Portal</Link>
          </Button>
          <Button asChild variant="hero" size="sm">
            <a href="/#contact">Get a Quote</a>
          </Button>
        </div>

        <button
          className={cn("md:hidden p-2", onLanding ? "text-white" : "text-foreground")}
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
            <Button asChild variant="outline"><Link to="/portal">Client Portal</Link></Button>
            <Button asChild variant="hero"><a href="/#contact">Get a Quote</a></Button>
          </div>
        </div>
      )}
    </header>
  );
};
