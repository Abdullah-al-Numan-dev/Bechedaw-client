"use client";

import { useState } from "react";
import { useApi } from "@/hooks/useApi";
import { formatPrice } from "@/lib/format";
import { Empty, Pager, Pending, StatusBadge } from "./Parts";

interface Payment {
  _id: string;
  transactionId: string;
  amount: number;
  status: string;
  createdAt: string;
  order: { listingTitle: string };
}

export function PaymentHistory({ path }: { path: "/payments/my" | "/payments/sales" }) {
  const [page, setPage] = useState(1);
  const { data, meta, error } = useApi<Payment[]>(`${path}?page=${page}`);

  return (
    <>
      <h1 className="text-3xl">Payment history</h1>
      {!data ? <Pending error={error} /> : !data.length ? <Empty>No payments yet.</Empty> : (
        <div className="overflow-x-auto rounded-xl border bg-card">
          <table className="w-full min-w-160 text-left text-sm">
            <thead className="bg-muted">
              <tr>{["Transaction", "Item", "Amount", "Status", "Date"].map((head) => <th key={head} className="p-3">{head}</th>)}</tr>
            </thead>
            <tbody>
              {data.map((payment) => (
                <tr key={payment._id} className="border-t">
                  <td className="p-3 font-mono">{payment.transactionId}</td>
                  <td className="p-3">{payment.order.listingTitle}</td>
                  <td className="p-3">{formatPrice(payment.amount)}</td>
                  <td className="p-3"><StatusBadge status={payment.status} /></td>
                  <td className="p-3">{new Date(payment.createdAt).toLocaleDateString("en-GB")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {meta && <Pager page={page} totalPages={meta.totalPages} onChange={setPage} />}
    </>
  );
}
