import { customers } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function CustomerHealth() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer Health</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {customers.slice(0, 5).map((customer) => (
          <div key={customer.id} className="flex items-center justify-between">
            <div>
              <p className="font-medium">{customer.company}</p>
              <p className="text-sm text-muted-foreground">{customer.plan}</p>
            </div>

            <div className="font-semibold">{customer.healthScore}%</div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
