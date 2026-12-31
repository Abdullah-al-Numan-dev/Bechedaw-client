"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { Order } from "@/types";
import { ConfirmButton } from "./ConfirmButton";
import { Empty, StatusBadge } from "./Parts";

export function SalesTable({ orders, onChange }: { orders: Order[]; onChange: () => void }) {
  if (!orders.length) return <Empty>No sales yet.</Empty>;

  const act = async (id: string, action: "ship" | "deliver") => {
    try {
      const { message } = await api(`/orders/${id}/${action}`, { method: "PATCH", auth: true });
      toast.success(message);
      onChange();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not update");
    }
  };

  return (
    <div className="overflow-x-auto rounded-xl border bg-card">
      <table className="w-full min-w-200 text-left text-sm">
        <thead className="bg-muted">
          <tr>{["Order", "Item", "Buyer", "Amount", "Payment", "Status", "Action"].map((head) => <th key={head} className="p-3">{head}</th>)}</tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id} className="border-t align-top">
              <td className="p-3 font-mono">{order._id.slice(-8)}</td>
              <td className="p-3">{order.listingTitle}</td>
              <td className="p-3">
                <p className="font-bold">{order.buyerId.name}</p>
                <p>{order.shippingAddress.phone}</p>
                <p className="text-muted-foreground">{order.shippingAddress.address}, {order.shippingAddress.city}</p>
              </td>
              <td className="p-3">{formatPrice(order.amount)}</td>
              <td className="p-3"><StatusBadge status={order.paymentStatus} /></td>
              <td className="p-3"><StatusBadge status={order.status} /></td>
              <td className="p-3">
                {order.status === "confirmed" && <Button onClick={() => act(order._id, "ship")}>Mark shipped</Button>}
                {order.status === "shipped" && (
                  <ConfirmButton label="Mark delivered" message="Confirm that the buyer received the item." onConfirm={() => act(order._id, "deliver")} />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
