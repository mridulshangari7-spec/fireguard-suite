import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";
import { Link } from "react-router-dom";

const Portal = () => (
  <div className="min-h-screen flex flex-col bg-gradient-subtle">
    <Navbar />
    <main className="flex-1 grid place-items-center pt-24 pb-16">
      <Card className="p-10 max-w-md w-full mx-4 shadow-elegant text-center">
        <div className="h-14 w-14 rounded-2xl bg-accent grid place-items-center mx-auto">
          <Lock className="h-6 w-6 text-primary" />
        </div>
        <h1 className="mt-6 text-2xl font-bold tracking-tight">Client Login</h1>
        <p className="mt-2 text-muted-foreground text-sm">
          Sign in to view your extinguisher list and check your <span className="font-medium text-foreground">Next Service Date</span>.
        </p>
        <p className="mt-6 text-xs text-muted-foreground bg-muted rounded-lg p-3">
          Secure login is being provisioned. Activates once Lovable Cloud is enabled.
        </p>
        <Button asChild variant="hero" className="mt-6 w-full">
          <Link to="/">Back to Home</Link>
        </Button>
      </Card>
    </main>
    <Footer />
  </div>
);

export default Portal;
