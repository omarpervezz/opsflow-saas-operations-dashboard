import { tasks } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const columns = [
  { label: "Backlog", value: "backlog" },
  { label: "In Progress", value: "in-progress" },
  { label: "Review", value: "review" },
  { label: "Done", value: "done" },
];

export function TasksPage() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Workflow Board</h1>
        <p className="text-muted-foreground">
          Track internal tasks across product, support, and operations.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        {columns.map((column) => {
          const columnTasks = tasks.filter(
            (task) => task.status === column.value,
          );

          return (
            <Card key={column.value}>
              <CardHeader>
                <CardTitle className="text-base">{column.label}</CardTitle>
              </CardHeader>

              <CardContent className="space-y-3">
                {columnTasks.map((task) => (
                  <div
                    key={task.id}
                    className="rounded-lg border bg-background p-3"
                  >
                    <p className="text-sm font-medium">{task.title}</p>
                  </div>
                ))}

                {columnTasks.length === 0 && (
                  <p className="text-sm text-muted-foreground">No tasks</p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
