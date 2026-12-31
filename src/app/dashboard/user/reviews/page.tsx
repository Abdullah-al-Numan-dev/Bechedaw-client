"use client";

import { Empty, Pending } from "@/components/dashboard/Parts";
import { useApi } from "@/hooks/useApi";
import type { Review } from "@/types";

export default function ReviewsPage() {
  const { data, error } = useApi<Review[]>("/reviews/my");
  if (!data) return <Pending error={error} />;

  return (
    <>
      <h1 className="text-3xl">My reviews</h1>
      {!data.length && <Empty>Delivered orders can be reviewed from their order page.</Empty>}
      {data.map((review) => (
        <article key={review._id} className="rounded-xl border bg-card p-4">
          <h2 className="text-lg">{review.listingId?.title} · {review.rating}/5</h2>
          <p className="text-muted-foreground">{review.comment}</p>
        </article>
      ))}
    </>
  );
}