"use client";

import { use, useState } from "react";
import { ConfirmButton } from "@/components/dashboard/ConfirmButton";
import { Pending, StatusBadge } from "@/components/dashboard/Parts";
import { Input } from "@/components/ui/input";
import { useApi } from "@/hooks/useApi";
import { act } from "@/lib/act";
import { formatPrice } from "@/lib/format";
import type { Order } from "@/types";

export default function AdminOrder({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: order, error, reload } = useApi<Order>(`/orders/${id}`);
  const [reason, setReason] = useState("");
  if (!order) return <Pending error={error} />;

  return (
    <div className="max-w-xl space-y-4">
      <h1 className="text-3xl">{order.listingTitle}</h1>
      <p className="font-mono text-sm">{order._id}</p>
      <p className="text-2xl font-bold">{formatPrice(order.amount)}</p>
      <div className="flex gap-2"><StatusBadge status={order.status} /><StatusBadge status={order.paymentStatus} /></div>
      <p><strong>Buyer:</strong> {order.buyerId.name} ({order.buyerId.email})</p>
      <p><strong>Seller:</strong> {order.sellerId.businessName ?? order.sellerId.name}</p>
      <p><strong>Ship to:</strong> {order.shippingAddress.address}, {order.shippingAddress.city}</p>
      <ol className="border-l-2 pl-4">
        {order.timeline.map((step) => (
          <li key={step.status + step.at} className="capitalize">{step.status} · {new Date(step.at).toLocaleString("en-GB")}</li>
        ))}
      </ol>
      {order.paymentStatus === "paid" && (
        <div className="flex gap-2">
          <Input aria-label="Refund reason" placeholder="Refund reason (5+ characters)" value={reason} onChange={(event) => setReason(event.target.value)} />
          <ConfirmButton label="Refund" message="This returns the full amount to the buyer." onConfirm={() => act(`/payments/${id}/refund`, "POST", { reason }, reload)} />
        </div>
      )}
    </div>
  );
}
