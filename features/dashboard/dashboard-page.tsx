import { CustomerHealth } from "./components/customer-health";
import { RevenueChart } from "./components/revenue-chart";
import { StatsCards } from "./components/stats-cards";
import { SupportWidget } from "./components/support-widget";
import { RecentActivity } from "./components/recent-activity";
import { HighRiskCustomers } from "./components/high-risk-customers";
import { UpcomingRenewals } from "./components/upcoming-renewals";

export function DashboardPage() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of revenue, customers, support, and operational performance.
        </p>
      </div>

      <StatsCards />
      <RevenueChart />

      <div className="grid gap-6 xl:grid-cols-3">
        <CustomerHealth />
        <SupportWidget />
        <RecentActivity />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <HighRiskCustomers />
        <UpcomingRenewals />
      </div>
    </div>
  );
}
