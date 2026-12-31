import { MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import type { Listing } from "@/types";

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-transform hover:-translate-y-1">
      <div className="relative aspect-4/3">
        <Image
          src={listing.images[0]}
          alt={listing.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <Badge className="absolute top-3 left-3 capitalize">{listing.condition}</Badge>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-sm text-muted-foreground">{listing.categoryId.name}</p>
        <h3 className="line-clamp-1 text-lg">{listing.title}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{listing.description}</p>
        <p className="mt-auto font-heading text-2xl font-extrabold text-primary">{formatPrice(listing.price)}</p>
        <p className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="size-4" aria-hidden />
          {listing.location}
        </p>
        <Button asChild className="mt-2 w-full">
          <Link href={`/listings/${listing._id}`}>View Details</Link>
        </Button>
      </div>
    </article>
  );
}