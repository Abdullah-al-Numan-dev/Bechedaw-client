"use client";

import { useState } from "react";
import { useApi } from "@/hooks/useApi";
import type { Order } from "@/types";
import { OrderTable } from "./OrderTable";
import { Pager, Pending } from "./Parts";

const statuses = ["pending", "confirmed", "shipped", "delivered", "cancelled", "refunded"];

export function OrdersView({ basePath }: { basePath: string }) {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const { data, meta, error } = useApi<Order[]>(`/orders/my?page=${page}${status && `&status=${status}`}`);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl">My orders</h1>
        <select aria-label="Filter by status" value={status} className="h-9 rounded-md border bg-card px-3 text-sm"
          onChange={(event) => { setStatus(event.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          {statuses.map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
      </div>
      {data ? <OrderTable orders={data} basePath={basePath} /> : <Pending error={error} />}
      {meta && <Pager page={page} totalPages={meta.totalPages} onChange={setPage} />}
    </>
  );
}