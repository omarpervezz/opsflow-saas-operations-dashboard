"use client";

import { Customer } from "@/types";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

interface CustomerDetailsDrawerProps {
  customer: Customer | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CustomerDetailsDrawer({
  customer,
  open,
  onOpenChange,
}: CustomerDetailsDrawerProps) {
  if (!customer) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full bg-background p-6 sm:max-w-md">
        <SheetHeader className="p-0">
          <SheetTitle>{customer.company}</SheetTitle>
          <SheetDescription>
            Customer account, plan, MRR, and health overview.
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-5">
          <div>
            <p className="text-sm text-muted-foreground">Contact</p>
            <p className="font-medium">{customer.name}</p>
            <p className="text-sm text-muted-foreground">{customer.email}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">Plan</p>
              <p className="mt-1 font-semibold">{customer.plan}</p>
            </div>

            <div className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">MRR</p>
              <p className="mt-1 font-semibold">${customer.mrr}</p>
            </div>

            <div className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">Health</p>
              <p className="mt-1 font-semibold">{customer.healthScore}%</p>
            </div>

            <div className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">Status</p>
              <div className="mt-1">
                <StatusBadge value={customer.status} />
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
