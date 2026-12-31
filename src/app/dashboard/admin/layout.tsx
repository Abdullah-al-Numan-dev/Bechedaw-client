import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { requireUser } from "@/lib/session";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser(["admin"]);
  return <DashboardShell user={user}>{children}</DashboardShell>;
}
