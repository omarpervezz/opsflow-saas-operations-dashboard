import { RevenueChart } from "@/features/dashboard/components/revenue-chart";
import { Card, CardContent } from "@/components/ui/card";

export function ReportsPage() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground">
          Revenue, customer growth, churn, and operational performance reports.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Churn Rate</p>
            <h2 className="mt-2 text-3xl font-bold">4.2%</h2>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">
              Avg. Ticket Resolution
            </p>
            <h2 className="mt-2 text-3xl font-bold">6.4h</h2>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Expansion Revenue</p>
            <h2 className="mt-2 text-3xl font-bold">$8,900</h2>
          </CardContent>
        </Card>
      </div>

      <RevenueChart />
    </div>
  );
}
