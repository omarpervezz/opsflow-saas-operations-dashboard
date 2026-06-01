import { CustomersTable } from "./components/customers-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function CustomersPage() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Customers</h1>
        <p className="text-muted-foreground">
          Manage customer accounts, plans, MRR, and health status.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Customer Accounts</CardTitle>
        </CardHeader>

        <CardContent>
          <CustomersTable />
        </CardContent>
      </Card>
    </div>
  );
}
