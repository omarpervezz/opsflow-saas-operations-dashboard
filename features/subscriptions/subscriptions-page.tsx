import { subscriptions } from "@/lib/mock-data";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SubscriptionsPage() {
  const totalMRR = subscriptions.reduce((sum, item) => sum + item.amount, 0);

  const failedPayments = subscriptions.filter(
    (item) => item.paymentStatus === "failed",
  ).length;

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Subscriptions</h1>

        <p className="text-muted-foreground">
          Billing overview, renewals, and payment tracking.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">
              Monthly Recurring Revenue
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              ${totalMRR.toLocaleString()}
            </h2>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Failed Payments</p>

            <h2 className="mt-2 text-3xl font-bold">{failedPayments}</h2>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Subscription Accounts</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="overflow-hidden rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="px-4 py-3 text-left">Customer</th>
                  <th className="px-4 py-3 text-left">Plan</th>
                  <th className="px-4 py-3 text-left">Amount</th>
                  <th className="px-4 py-3 text-left">Renewal</th>
                  <th className="px-4 py-3 text-left">Status</th>
                </tr>
              </thead>

              <tbody>
                {subscriptions.map((subscription) => (
                  <tr key={subscription.id} className="border-t">
                    <td className="px-4 py-3 font-medium">
                      {subscription.customerName}
                    </td>

                    <td className="px-4 py-3">{subscription.plan}</td>

                    <td className="px-4 py-3">${subscription.amount}</td>

                    <td className="px-4 py-3">{subscription.renewalDate}</td>

                    <td className="px-4 py-3">
                      <StatusBadge value={subscription.paymentStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
