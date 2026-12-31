"use client";

import { DataTable } from "@/components/dashboard/DataTable";
import { Pager, Pending, StatCard, StatusBadge } from "@/components/dashboard/Parts";
import { useApi } from "@/hooks/useApi";
import { useFilters } from "@/hooks/useFilters";
import { formatPrice } from "@/lib/format";

interface Row {
  _id: string; transactionId: string; orderId: string; amount: number; method: string;
  status: string; needsRefund: boolean; buyer: { name: string }[]; seller: { name: string }[];
}

export default function Transactions() {
  const filters = useFilters();
  const { data, meta, error } = useApi<Row[]>(`/payments/manage?${filters.query}`);
  const stats = useApi<{ totalRevenue: number }>("/analytics/admin");

  return (
    <>
      <h1 className="text-3xl">Transactions</h1>
      <StatCard label="Platform revenue" value={stats.data ? formatPrice(stats.data.totalRevenue) : "..."} />
      {!data ? <Pending error={error} /> : (
        <DataTable rows={data} columns={[
          ["Transaction ID", (row) => <span className="font-mono">{row.transactionId}</span>],
          ["Order ID", (row) => <span className="font-mono">{row.orderId.slice(-8)}</span>],
          ["Buyer", (row) => row.buyer[0]?.name],
          ["Seller", (row) => row.seller[0]?.name],
          ["Amount", (row) => formatPrice(row.amount)],
          ["Method", (row) => row.method],
          ["Status", (row) => <StatusBadge status={row.needsRefund ? "needs refund" : row.status} />],
        ]} />
      )}
      {meta && <Pager page={filters.page} totalPages={meta.totalPages} onChange={filters.setPage} />}
    </>
  );
}
