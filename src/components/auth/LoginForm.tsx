"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Field } from "@/components/shared/Field";
import { Button } from "@/components/ui/button";
import { clearToken } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

export function LoginForm({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setLoading(true);
    const { error } = await authClient.signIn.email({
      email: String(data.get("email")),
      password: String(data.get("password")),
    });
    setLoading(false);
    if (error) return toast.error(error.message ?? "Login failed");

    clearToken();
    toast.success("Welcome back");
    router.push(redirectTo);
    router.refresh();
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label="Email" name="email" type="email" required />
      <Field label="Password" name="password" type="password" required />
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Signing in..." : "Login"}
      </Button>
      <p className="text-center text-sm">
        New here? <Link href="/register" className="font-bold underline">Create an account</Link>
      </p>
    </form>
  );
}