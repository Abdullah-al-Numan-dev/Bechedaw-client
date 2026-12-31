import { ListingCard } from "@/components/listing/ListingCard";
import { Skeleton } from "@/components/ui/skeleton";
import { serverFetch } from "@/lib/server-api";
import type { Listing } from "@/types";

const grid = "grid gap-6 sm:grid-cols-2 lg:grid-cols-4";

export async function FeaturedListings() {
  const listings = await serverFetch<Listing[]>("/listings/featured");

  if (!listings) return <p>We couldn&apos;t load listings. Please refresh the page.</p>;
  if (!listings.length) return <p>No featured listings yet. Check back soon.</p>;

  return (
    <div className={grid}>
      {listings.map((listing) => (
        <ListingCard key={listing._id} listing={listing} />
      ))}
    </div>
  );
}

export function FeaturedSkeleton() {
  return (
    <div className={grid} aria-busy="true">
      {[1, 2, 3, 4].map((item) => (
        <Skeleton key={item} className="h-96 rounded-xl" />
      ))}
    </div>
  );
}