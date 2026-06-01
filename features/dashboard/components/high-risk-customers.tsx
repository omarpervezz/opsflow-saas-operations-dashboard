import { customers } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function HighRiskCustomers() {
  const riskyCustomers = customers
    .filter((customer) => customer.status === "at-risk")
    .slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle>High Risk Customers</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {riskyCustomers.map((customer) => (
          <div key={customer.id} className="flex items-center justify-between">
            <div>
              <p className="font-medium">{customer.company}</p>
              <p className="text-sm text-muted-foreground">{customer.plan}</p>
            </div>

            <div className="text-amber-600 font-semibold">
              {customer.healthScore}%
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
