import { subscriptions } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function UpcomingRenewals() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Renewals</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {subscriptions.slice(0, 5).map((subscription) => (
          <div
            key={subscription.id}
            className="flex items-center justify-between"
          >
            <div>
              <p className="font-medium">{subscription.customerName}</p>
              <p className="text-sm text-muted-foreground">
                {subscription.plan}
              </p>
            </div>

            <div className="text-sm">{subscription.renewalDate}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
