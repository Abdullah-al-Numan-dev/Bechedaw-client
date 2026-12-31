import { Star } from "lucide-react";
import { serverFetch } from "@/lib/server-api";
import type { Review } from "@/types";

export async function Testimonials() {
  const reviews = await serverFetch<Review[]>("/reviews/latest");
  if (!reviews?.length) return null;

  return (
    <section className="container-page py-16">
      <h2 className="mb-8 text-3xl">What buyers say</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {reviews.slice(0, 3).map((review) => (
          <figure key={review._id} className="flex h-full flex-col gap-4 rounded-xl border bg-card p-6">
            <div className="flex gap-1" role="img" aria-label={`${review.rating} out of 5 stars`}>
              {Array.from({ length: review.rating }, (_, index) => (
                <Star key={index} className="size-4 fill-peach text-peach" />
              ))}
            </div>
            <blockquote>{review.comment}</blockquote>
            <figcaption className="mt-auto text-sm text-muted-foreground">
              <span className="block font-bold text-foreground">{review.reviewerId?.name ?? "Buyer"}</span>
              {review.listingId?.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}