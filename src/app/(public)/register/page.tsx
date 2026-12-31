import { redirect } from "next/navigation";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { getUser } from "@/lib/session";

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const user = await getUser();
  if (user) redirect(type === "sell" ? "/become-seller" : "/");

  return (
    <main className="container-page max-w-md py-12">
      <h1 className="mb-6 text-4xl">Create your account</h1>
      <RegisterForm key={type} defaultType={type === "sell" ? "sell" : "buy"} />
    </main>
  );
}