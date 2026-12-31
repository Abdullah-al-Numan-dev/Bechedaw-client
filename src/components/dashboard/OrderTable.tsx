import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Order } from "@/types";
import { Empty, StatusBadge } from "./Parts";

export function OrderTable({ orders, basePath }: { orders: Order[]; basePath: string }) {
  if (!orders.length) return <Empty>No orders yet.</Empty>;

  return (
    <div className="overflow-x-auto rounded-xl border bg-card">
      <table className="w-full min-w-160 text-left text-sm">
        <thead className="bg-muted">
          <tr>{["Order ID", "Item", "Amount", "Payment", "Status", ""].map((head) => <th key={head} className="p-3">{head}</th>)}</tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id} className="border-t">
              <td className="p-3 font-mono">{order._id.slice(-8)}</td>
              <td className="p-3">{order.listingTitle}</td>
              <td className="p-3">{formatPrice(order.amount)}</td>
              <td className="p-3"><StatusBadge status={order.paymentStatus} /></td>
              <td className="p-3"><StatusBadge status={order.status} /></td>
              <td className="p-3"><Link href={`${basePath}/${order._id}`} className="font-bold underline">View</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}