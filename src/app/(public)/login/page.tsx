import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth/LoginForm";
import { getUser } from "@/lib/session";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ redirect?: string }> }) {
  const target = (await searchParams).redirect ?? "/";
  // Only allow paths on this site
  const redirectTo = /^\/(?![/\\])/.test(target) ? target : "/";
  if (await getUser()) redirect(redirectTo);

  return (
    <main className="container-page max-w-md py-12">
      <h1 className="mb-6 text-4xl">Welcome back</h1>
      <LoginForm redirectTo={redirectTo} />
    </main>
  );
}