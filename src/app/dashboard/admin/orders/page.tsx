"use client";

import { Search, Select } from "@/components/dashboard/Controls";
import { OrderTable } from "@/components/dashboard/OrderTable";
import { Pager, Pending } from "@/components/dashboard/Parts";
import { Input } from "@/components/ui/input";
import { useApi } from "@/hooks/useApi";
import { useFilters } from "@/hooks/useFilters";
import type { Order } from "@/types";

export default function AdminOrders() {
  const filters = useFilters();
  const { data, meta, error } = useApi<Order[]>(`/orders/manage?${filters.query}`);

  return (
    <>
      <h1 className="text-3xl">Orders</h1>
      <div className="flex flex-wrap items-center gap-3">
        <Search onChange={(value) => filters.set("search", value)} />
        <Select label="All statuses" options={["pending", "confirmed", "shipped", "delivered", "cancelled", "refunded"]} onChange={(value) => filters.set("status", value)} />
        <Select label="All payments" options={["unpaid", "paid", "failed", "refunded"]} onChange={(value) => filters.set("paymentStatus", value)} />
        <Input type="date" aria-label="From date" className="w-auto" onChange={(event) => filters.set("from", event.target.value)} />
        <Input type="date" aria-label="To date" className="w-auto" onChange={(event) => filters.set("to", event.target.value)} />
      </div>
      {data ? <OrderTable orders={data} basePath="/dashboard/admin/orders" /> : <Pending error={error} />}
      {meta && <Pager page={filters.page} totalPages={meta.totalPages} onChange={filters.setPage} />}
    </>
  );
}
