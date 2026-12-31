"use client";

import { toast } from "sonner";
import { Empty, Pending } from "@/components/dashboard/Parts";
import { ListingCard } from "@/components/listing/ListingCard";
import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import type { Listing } from "@/types";

export default function WishlistPage() {
  const { data, error, reload } = useApi<Listing[]>("/wishlist");
  if (!data) return <Pending error={error} />;

  const remove = async (id: string) => {
    try {
      await api(`/wishlist/${id}`, { method: "DELETE", auth: true });
      toast.success("Removed from wishlist");
      reload();
    } catch {
      toast.error("Could not remove the item");
    }
  };

  return (
    <>
      <h1 className="text-3xl">Wishlist</h1>
      {!data.length && <Empty>Save items you like and they will appear here.</Empty>}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {data.map((listing) => (
          <div key={listing._id} className="flex flex-col gap-2">
            <ListingCard listing={listing} />
            <Button variant="outline" onClick={() => remove(listing._id)}>Remove</Button>
          </div>
        ))}
      </div>
    </>
  );
}