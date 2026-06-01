import { tickets } from "@/lib/mock-data";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SupportPage() {
  const openTickets = tickets.filter(
    (ticket) => ticket.status === "open",
  ).length;
  const highPriority = tickets.filter(
    (ticket) => ticket.priority === "high",
  ).length;

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Support Queue</h1>
        <p className="text-muted-foreground">
          Track customer issues, priorities, and support workflow status.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Open Tickets</p>
            <h2 className="mt-2 text-3xl font-bold">{openTickets}</h2>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">High Priority</p>
            <h2 className="mt-2 text-3xl font-bold">{highPriority}</h2>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Ticket Queue</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="overflow-hidden rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="px-4 py-3 text-left">Issue</th>
                  <th className="px-4 py-3 text-left">Customer</th>
                  <th className="px-4 py-3 text-left">Priority</th>
                  <th className="px-4 py-3 text-left">Status</th>
                </tr>
              </thead>

              <tbody>
                {tickets.map((ticket) => (
                  <tr key={ticket.id} className="border-t">
                    <td className="px-4 py-3 font-medium">{ticket.title}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {ticket.customer}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge value={ticket.priority} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge value={ticket.status} />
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
