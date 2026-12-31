import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { formatPrice } from "@/lib/format";
import { serverFetch } from "@/lib/server-api";
import { requireUser } from "@/lib/session";
import type { Listing } from "@/types";

export default async function CheckoutPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser(["user", "seller"]);
  const { id } = await params;
  const listing = await serverFetch<Listing>(`/listings/${encodeURIComponent(id)}`);
  if (!listing) notFound();

  return (
    <main className="container-page grid max-w-4xl gap-10 py-10 md:grid-cols-2">
      <section>
        <h1 className="mb-6 text-3xl">Shipping details</h1>
        <CheckoutForm listingId={listing._id} name={user.name} />
      </section>
      <aside className="self-start rounded-xl border bg-card p-5">
        <div className="relative mb-4 aspect-4/3 overflow-hidden rounded-md">
          <Image src={listing.images[0]} alt={listing.title} fill sizes="400px" className="object-cover" />
        </div>
        <h2 className="text-xl">{listing.title}</h2>
        <p className="mt-2 font-heading text-3xl font-extrabold text-primary">{formatPrice(listing.price)}</p>
        <p className="mt-2 text-sm text-muted-foreground">We hold this item for 30 minutes while you pay.</p>
      </aside>
    </main>
  );
}