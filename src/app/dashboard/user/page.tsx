"use client";

import { OrderTable } from "@/components/dashboard/OrderTable";
import { Empty, Pending, StatCard } from "@/components/dashboard/Parts";
import { useApi } from "@/hooks/useApi";
import { formatPrice } from "@/lib/format";
import type { Order, Review } from "@/types";

interface Stats {
  totalOrders: number;
  totalSpent: number;
  wishlistCount: number;
  recentOrders: Order[];
  recentReviews: Review[];
}

export default function UserOverview() {
  const { data, error } = useApi<Stats>("/analytics/user");
  if (!data) return <Pending error={error} />;

  return (
    <>
      <h1 className="text-3xl">Overview</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total orders" value={data.totalOrders} />
        <StatCard label="Total spent" value={formatPrice(data.totalSpent)} />
        <StatCard label="Wishlist items" value={data.wishlistCount} />
      </div>
      <h2 className="text-xl">Recent orders</h2>
      <OrderTable orders={data.recentOrders} basePath="/dashboard/user/orders" />
      <h2 className="text-xl">Recent reviews</h2>
      {data.recentReviews.length ? (
        <ul className="divide-y rounded-xl border bg-card px-4">
          {data.recentReviews.map((review) => (
            <li key={review._id} className="py-3">
              <p className="font-bold">{review.listingId?.title} · {review.rating}/5</p>
              <p className="text-muted-foreground">{review.comment}</p>
            </li>
          ))}
        </ul>
      ) : <Empty>No reviews yet.</Empty>}
    </>
  );
}