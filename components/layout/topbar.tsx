import { MobileSidebar } from "./mobile-sidebar";

export function Topbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-background px-6">
      <div className="flex items-center gap-3">
        <MobileSidebar />

        <div>
          <p className="text-sm text-muted-foreground">Welcome back</p>
          <h2 className="text-lg font-semibold">Operations Workspace</h2>
        </div>
      </div>

      <div className="rounded-full border px-3 py-1 text-sm text-muted-foreground">
        OpsFlow Demo
      </div>
    </header>
  );
}
