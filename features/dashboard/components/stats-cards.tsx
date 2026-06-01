import { customers, subscriptions, tickets } from "@/lib/mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { DollarSign, Users, CreditCard, AlertCircle } from "lucide-react";

export function StatsCards() {
  const monthlyRevenue = subscriptions.reduce(
    (sum, subscription) => sum + subscription.amount,
    0,
  );

  const activeCustomers = customers.filter(
    (customer) => customer.status === "active",
  ).length;

  const activeSubscriptions = subscriptions.filter(
    (subscription) => subscription.paymentStatus === "paid",
  ).length;

  const openTickets = tickets.filter(
    (ticket) => ticket.status === "open",
  ).length;

  const stats = [
    {
      title: "Monthly Revenue",
      value: `$${monthlyRevenue.toLocaleString()}`,
      change: "+12.4%",
      icon: DollarSign,
    },
    {
      title: "Active Customers",
      value: activeCustomers.toString(),
      icon: Users,
    },
    {
      title: "Active Subscriptions",
      value: activeSubscriptions.toString(),
      icon: CreditCard,
    },
    {
      title: "Open Tickets",
      value: openTickets.toString(),
      icon: AlertCircle,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Card key={stat.title}>
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <h3 className="mt-2 text-3xl font-bold">{stat.value}</h3>
                <p className="mt-1 text-sm text-emerald-600">
                  {stat.change} from last month
                </p>
              </div>

              <div className="rounded-lg border p-3">
                <Icon className="size-5" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
