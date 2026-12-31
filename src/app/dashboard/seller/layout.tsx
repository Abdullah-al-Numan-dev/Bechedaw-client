import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { requireUser } from "@/lib/session";

export default async function SellerLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser(["seller"]);
  return <DashboardShell user={user}>{children}</DashboardShell>;
}