"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Field } from "@/components/shared/Field";
import { Button } from "@/components/ui/button";
import { clearToken } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/upload";

export function RegisterForm({ defaultType }: { defaultType: "buy" | "sell" }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const password = String(data.get("password"));
    if (!/^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(password)) {
      return toast.error("Password needs 6+ characters with an uppercase and a lowercase letter");
    }

    setLoading(true);
    try {
      const image = await uploadImage(data.get("image") as File);
      const accountType = String(data.get("accountType"));
      const { error } = await authClient.signUp.email({
        name: String(data.get("name")),
        email: String(data.get("email")),
        password,
        image,
        accountType,
      });
      if (error) throw new Error(error.message);

      clearToken();
      toast.success("Account created");
      // New sellers submit their documents next
      router.push(accountType === "sell" ? "/become-seller" : "/");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <fieldset className="grid grid-cols-2 gap-3">
        <legend className="mb-2 text-sm font-medium">I want to</legend>
        {(["buy", "sell"] as const).map((type) => (
          <label key={type} className="rounded-lg border p-3 text-center font-bold has-checked:border-primary has-checked:bg-accent">
            <input type="radio" name="accountType" value={type} defaultChecked={type === defaultType} className="mr-2" />
            {type === "buy" ? "Buy" : "Sell"}
          </label>
        ))}
      </fieldset>
      <Field label="Name" name="name" required minLength={2} />
      <Field label="Email" name="email" type="email" required />
      <Field label="Password" name="password" type="password" required minLength={6} />
      <Field label="Profile photo (max 2 MB)" name="image" type="file" accept="image/jpeg,image/png,image/webp" required />
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Creating account..." : "Register"}
      </Button>
      <p className="text-center text-sm">
        Already registered? <Link href="/login" className="font-bold underline">Login</Link>
      </p>
    </form>
  );
}