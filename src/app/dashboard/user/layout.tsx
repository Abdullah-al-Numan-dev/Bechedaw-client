import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { requireUser } from "@/lib/session";

export default async function UserLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser(["user", "seller"]);
  if (user.role === "seller") redirect("/dashboard/seller");
  return <DashboardShell user={user}>{children}</DashboardShell>;
}