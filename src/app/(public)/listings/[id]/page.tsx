import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/listing/Gallery";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { serverFetch } from "@/lib/server-api";
import type { Listing, Review } from "@/types";
import { BuyActions } from "@/components/listing/BuyActions";

type Details = Listing & {
  views: number;
  sellerId: { _id: string; name: string; businessName?: string };
};

const getListing = async (id: string): Promise<Details> => {
  const response = await fetch(`${process.env.API_URL}/api/v1/listings/${encodeURIComponent(id)}`, {
    cache: "no-store",
  });
  if (response.status === 404 || response.status === 400) notFound();
  if (!response.ok) throw new Error("Could not load the listing");
  return (await response.json()).data;
};

export default async function ListingPage({ params }: { params: Promise<{ id: string }> }) {
  const listing = await getListing((await params).id);
  const seller = await serverFetch<{ summary: { average: number; count: number }; reviews: Review[] }>(
    `/reviews/seller/${listing.sellerId._id}`,
  );

  return (
    <main className="container-page grid gap-10 py-10 lg:grid-cols-[3fr_2fr]">
      <div className="min-w-0 space-y-8">
        <Gallery images={listing.images} title={listing.title} />
        <section>
          <h2 className="mb-3 text-2xl">Description</h2>
          <p className="whitespace-pre-line">{listing.description}</p>
        </section>
        <section>
          <h2 className="mb-3 text-2xl">Seller reviews</h2>
          {seller?.reviews.length ? (
            <ul className="divide-y">
              {seller.reviews.slice(0, 5).map((review) => (
                <li key={review._id} className="py-3">
                  <p className="font-bold">{review.reviewerId?.name ?? "Buyer"}: {review.rating}/5</p>
                  <p className="text-muted-foreground">{review.comment}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">This seller has no reviews yet.</p>
          )}
        </section>
      </div>

      <aside className="space-y-4 self-start rounded-xl border bg-card p-6 lg:sticky lg:top-32">
        <Badge className="capitalize">{listing.condition}</Badge>
        <h1 className="text-3xl">{listing.title}</h1>
        <p className="font-heading text-4xl font-extrabold text-primary">{formatPrice(listing.price)}</p>
        <p className="text-muted-foreground">
          {listing.categoryId.name} · {listing.location} · {listing.views} views
        </p>
        <BuyActions listingId={listing._id} sellerId={listing.sellerId._id} />
        <div className="border-t pt-4">
          <p className="font-bold">{listing.sellerId.businessName ?? listing.sellerId.name}</p>
          <p className="text-sm text-muted-foreground">
            {seller?.summary.count
              ? `Rated ${seller.summary.average}/5 from ${seller.summary.count} reviews`
              : "New seller"}
          </p>
        </div>
      </aside>
    </main>
  );
}