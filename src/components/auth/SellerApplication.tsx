"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Field } from "@/components/shared/Field";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/lib/api";

export function SellerApplication() {
  const router = useRouter();
  const [status, setStatus] = useState<string | null>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api<{ status: string } | null>("/seller-applications/me", { auth: true })
      .then(({ data }) => setStatus(data?.status ?? null))
      .catch((error) => {
        toast.error(error.message);
        setStatus(null);
      });
  }, []);

  if (status === undefined) return <Skeleton className="h-64 rounded-xl" />;
  if (status === "pending") {
    return <p className="rounded-xl border bg-card p-6">Your application is under review. We&apos;ll notify you when an admin decides.</p>;
  }

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = new FormData(event.currentTarget);
    if ((body.get("document") as File).size > 4 * 1024 * 1024) return toast.error("The document must be under 4 MB");

    setLoading(true);
    try {
      await api("/seller-applications", { method: "POST", body, auth: true });
      toast.success("Application submitted");
      setStatus("pending");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not submit");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      {status === "rejected" && <p className="text-destructive">Your last application was not approved. You can apply again.</p>}
      <Field label="Business name" name="businessName" required minLength={2} maxLength={80} />
      <div className="space-y-2">
        <label htmlFor="businessDescription" className="text-sm font-medium">Business description</label>
        <textarea id="businessDescription" name="businessDescription" required minLength={10} maxLength={500} rows={4} className="w-full rounded-md border border-input bg-card p-3 text-sm" />
      </div>
      <Field label="NID or document image (max 4 MB)" name="document" type="file" accept="image/jpeg,image/png,image/webp" required />
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Submitting..." : "Submit application"}
      </Button>
    </form>
  );
}