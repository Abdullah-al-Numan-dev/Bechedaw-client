import { headers } from "next/headers";
import { redirect } from "next/navigation";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role: "admin" | "user" | "seller";
  sellerStatus?: "pending" | "approved" | "rejected" | null;
}

export async function getUser(): Promise<SessionUser | null> {
  const response = await fetch(`${process.env.API_URL}/api/auth/get-session`, {
    headers: { cookie: (await headers()).get("cookie") ?? "" },
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Could not check your session");
  return (await response.json())?.user ?? null;
}

export async function requireUser(roles?: SessionUser["role"][]) {
  const user = await getUser();
  if (!user) redirect("/login");
  if (roles && !roles.includes(user.role)) redirect("/unauthorized");
  return user;
}