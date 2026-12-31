"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

export function BuyActions({ listingId, sellerId }: { listingId: string; sellerId: string }) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const user = session?.user;
  const canSave = !!user && user.role !== "admin" && user.id !== sellerId;

  useEffect(() => {
    if (!canSave) return;
    api<{ _id: string }[]>("/wishlist", { auth: true })
      .then(({ data }) => setSaved(data.some((item) => item._id === listingId)))
      .catch(() => {});
  }, [canSave, listingId]);

  if (user?.id === sellerId) return <p className="text-muted-foreground">This is your own listing.</p>;
  if (user?.role === "admin") return <p className="text-muted-foreground">Admin accounts can&apos;t buy items.</p>;

  const toggle = async () => {
    if (!user) return router.push(`/login?redirect=/listings/${listingId}`);
    setBusy(true);
    try {
      const { message } = await api(`/wishlist/${listingId}`, { method: saved ? "DELETE" : "POST", auth: true });
      setSaved(!saved);
      toast.success(message);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not update wishlist");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-2">
      <Button size="lg" className="w-full" asChild>
        <Link href={`/checkout/${listingId}`}>Buy Now</Link>
      </Button>
      <Button variant="outline" className="w-full" onClick={toggle} disabled={busy} aria-pressed={saved}>
        <Heart className={saved ? "fill-current" : ""} aria-hidden />
        {saved ? "Saved" : "Save for later"}
      </Button>
    </div>
  );
}