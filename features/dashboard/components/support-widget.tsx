import { tickets } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SupportWidget() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Tickets</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {tickets.slice(0, 5).map((ticket) => (
          <div key={ticket.id} className="flex items-center justify-between">
            <div>
              <p className="font-medium">{ticket.title}</p>
              <p className="text-sm text-muted-foreground">{ticket.customer}</p>
            </div>

            <span className="text-sm capitalize">{ticket.status}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
