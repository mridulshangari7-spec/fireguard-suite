import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Boxes, Users, AlertTriangle, CheckCircle2 } from "lucide-react";

// Placeholder data — will be replaced with live Lovable Cloud queries.
const equipment = [
  { id: "EX-1042", type: "ABC Extinguisher 5kg", customer: "Acme Manufacturing", lastService: "2025-01-12", nextService: "2026-04-28", days: 6 },
  { id: "HS-209",  type: "Fire Hose Reel 30m",   customer: "Northridge Hospital",  lastService: "2024-11-02", nextService: "2026-05-10", days: 18 },
  { id: "AL-77",   type: "Smoke Alarm System",   customer: "Beacon Data Center",   lastService: "2025-02-20", nextService: "2026-05-22", days: 30 },
  { id: "EX-998",  type: "CO₂ Extinguisher 2kg", customer: "Harbor Restaurants",   lastService: "2024-10-14", nextService: "2026-07-15", days: 84 },
];

const statusFor = (days: number) => {
  if (days <= 14) return { label: `Due in ${days}d`, variant: "destructive" as const };
  if (days <= 30) return { label: `Due in ${days}d`, variant: "warning" as const };
  return { label: `In ${days}d`, variant: "success" as const };
};

const Admin = () => (
  <div className="min-h-screen flex flex-col bg-gradient-subtle">
    <Navbar />
    <main className="flex-1 pt-24 pb-16">
      <div className="container">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="text-sm font-semibold text-primary uppercase tracking-wider">Admin Dashboard</div>
            <h1 className="mt-2 text-4xl font-bold">Equipment & Customers</h1>
          </div>
          <p className="text-xs text-muted-foreground bg-muted rounded-lg px-3 py-2">
            Demo data — live records appear once Lovable Cloud is enabled.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Boxes, label: "Equipment tracked", value: "1,284" },
            { icon: Users, label: "Active customers", value: "187" },
            { icon: AlertTriangle, label: "Due in 30 days", value: "23", accent: true },
            { icon: CheckCircle2, label: "Compliant", value: "98.4%" },
          ].map((s) => (
            <Card key={s.label} className="p-5 shadow-card border-border">
              <div className="flex items-center justify-between">
                <s.icon className={`h-5 w-5 ${s.accent ? "text-primary" : "text-muted-foreground"}`} />
              </div>
              <div className="mt-3 text-3xl font-bold">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </Card>
          ))}
        </div>

        <Card className="mt-8 shadow-card overflow-hidden">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-semibold">Service Tracker</h2>
            <p className="text-sm text-muted-foreground">Items due for inspection in the next 30 days are flagged.</p>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Equipment</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Last service</TableHead>
                  <TableHead>Next service</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {equipment.map((e) => {
                  const s = statusFor(e.days);
                  return (
                    <TableRow key={e.id}>
                      <TableCell className="font-mono text-xs">{e.id}</TableCell>
                      <TableCell className="font-medium">{e.type}</TableCell>
                      <TableCell className="text-muted-foreground">{e.customer}</TableCell>
                      <TableCell className="text-muted-foreground">{e.lastService}</TableCell>
                      <TableCell>{e.nextService}</TableCell>
                      <TableCell><Badge variant={s.variant}>{s.label}</Badge></TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>
    </main>
    <Footer />
  </div>
);

export default Admin;
