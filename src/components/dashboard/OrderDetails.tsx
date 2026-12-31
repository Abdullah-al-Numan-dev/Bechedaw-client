"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { Order } from "@/types";
import { ConfirmButton } from "./ConfirmButton";
import { Pending, StatusBadge } from "./Parts";

const message = (error: unknown) => (error instanceof Error ? error.message : "Something went wrong");

export function OrderDetails({ id }: { id: string }) {
  const { data: order, error, reload } = useApi<Order>(`/orders/${id}`);
  const reviews = useApi<{ orderId: string }[]>("/reviews/my");
  const [rating, setRating] = useState(5);
  if (!order) return <Pending error={error} />;

  const reviewed = reviews.data?.some((review) => review.orderId === id);
  const unpaid = order.status === "pending" && order.paymentStatus !== "paid";

  const act = async (action: "deliver" | "cancel") => {
    try {
      const result = await api(`/orders/${id}/${action}`, { method: "PATCH", auth: true });
      toast.success(result.message);
      reload();
    } catch (error) {
      toast.error(message(error));
    }
  };

  const pay = async () => {
    try {
      const { data } = await api<{ paymentUrl: string }>("/payments/init", { method: "POST", auth: true, body: JSON.stringify({ orderId: id }) });
      window.location.assign(data.paymentUrl);
    } catch (error) {
      toast.error(message(error));
    }
  };

  const review = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const comment = String(new FormData(event.currentTarget).get("comment"));
    try {
      await api("/reviews", { method: "POST", auth: true, body: JSON.stringify({ orderId: id, rating, comment }) });
      toast.success("Review submitted");
      reviews.reload();
    } catch (error) {
      toast.error(message(error));
    }
  };

  return (
    <>
      {/* This block is also what prints as the receipt */}
      <section className="space-y-3 rounded-xl border bg-card p-6">
        <p className="hidden font-heading text-2xl font-extrabold print:block">Bechedaw.com receipt</p>
        <h1 className="text-3xl">{order.listingTitle}</h1>
        <p className="font-mono text-sm">Order {order._id}</p>
        <p className="font-heading text-3xl font-extrabold">{formatPrice(order.amount)}</p>
        <div className="flex gap-2">
          <StatusBadge status={order.status} />
          <StatusBadge status={order.paymentStatus} />
        </div>
        <p><strong>Seller:</strong> {order.sellerId.businessName ?? order.sellerId.name} {order.sellerId.phone}</p>
        <p><strong>Ship to:</strong> {order.shippingAddress.name}, {order.shippingAddress.phone}, {order.shippingAddress.address}, {order.shippingAddress.city}</p>
        <p className="text-sm text-muted-foreground">Ordered {new Date(order.createdAt).toLocaleDateString("en-GB")}</p>
      </section>

      <div className="flex flex-wrap gap-3 print:hidden">
        {unpaid && <Button onClick={pay}>Pay now</Button>}
        {unpaid && <ConfirmButton label="Cancel order" message="This releases the item for other buyers." onConfirm={() => act("cancel")} />}
        {order.status === "shipped" && <Button onClick={() => act("deliver")}>Mark as Delivered</Button>}
        {order.paymentStatus === "paid" && <Button variant="outline" onClick={() => window.print()}>Download receipt</Button>}
      </div>

      <section className="print:hidden">
        <h2 className="mb-3 text-xl">Timeline</h2>
        <ol className="space-y-3 border-l-2 pl-4">
          {order.timeline.map((step) => (
            <li key={step.status + step.at}>
              <p className="font-bold capitalize">{step.status}</p>
              <p className="text-sm text-muted-foreground">{new Date(step.at).toLocaleString("en-GB")}</p>
            </li>
          ))}
        </ol>
      </section>

      {order.status === "delivered" && reviews.data && !reviewed && (
        <form onSubmit={review} className="max-w-md space-y-3 print:hidden">
          <h2 className="text-xl">Leave a Review</h2>
          <select aria-label="Rating" value={rating} onChange={(event) => setRating(Number(event.target.value))} className="h-9 rounded-md border bg-card px-3 text-sm">
            {[5, 4, 3, 2, 1].map((value) => <option key={value} value={value}>{value} out of 5</option>)}
          </select>
          <textarea name="comment" aria-label="Comment" required minLength={5} maxLength={500} rows={4} className="w-full rounded-md border bg-card p-3 text-sm" />
          <Button type="submit">Submit review</Button>
        </form>
      )}
    </>
  );
}