import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const badgeStyles: Record<string, string> = {
  active: "bg-emerald-100 text-emerald-700 hover:bg-emerald-100",
  trial: "bg-blue-100 text-blue-700 hover:bg-blue-100",
  "at-risk": "bg-amber-100 text-amber-700 hover:bg-amber-100",
  churned: "bg-red-100 text-red-700 hover:bg-red-100",

  paid: "bg-emerald-100 text-emerald-700 hover:bg-emerald-100",
  pending: "bg-amber-100 text-amber-700 hover:bg-amber-100",
  failed: "bg-red-100 text-red-700 hover:bg-red-100",

  low: "bg-muted text-muted-foreground hover:bg-muted",
  medium: "bg-amber-100 text-amber-700 hover:bg-amber-100",
  high: "bg-red-100 text-red-700 hover:bg-red-100",

  open: "bg-blue-100 text-blue-700 hover:bg-blue-100",
  "in-progress": "bg-amber-100 text-amber-700 hover:bg-amber-100",
  resolved: "bg-emerald-100 text-emerald-700 hover:bg-emerald-100",
};

interface StatusBadgeProps {
  value: string;
}

export function StatusBadge({ value }: StatusBadgeProps) {
  return (
    <Badge variant="secondary" className={cn("capitalize", badgeStyles[value])}>
      {value}
    </Badge>
  );
}
