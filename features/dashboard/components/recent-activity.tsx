import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const activities = [
  {
    id: 1,
    title: "CloudSync upgraded to Enterprise",
    time: "2 hours ago",
  },
  {
    id: 2,
    title: "New support ticket created by WorkflowIQ",
    time: "4 hours ago",
  },
  {
    id: 3,
    title: "Invoice paid by Supportly",
    time: "6 hours ago",
  },
  {
    id: 4,
    title: "Customer TaskPilot started trial",
    time: "1 day ago",
  },
];

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-start justify-between border-b pb-3 last:border-0"
          >
            <div>
              <p className="font-medium">{activity.title}</p>
              <p className="text-sm text-muted-foreground">{activity.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
