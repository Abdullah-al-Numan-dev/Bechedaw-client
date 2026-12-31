"use client";

import { BarCard } from "@/components/dashboard/BarCard";
import { Pending, StatCard } from "@/components/dashboard/Parts";
import { SalesTable } from "@/components/dashboard/SalesTable";
import { useApi } from "@/hooks/useApi";
import { formatPrice } from "@/lib/format";
import type { Order } from "@/types";

interface Stats {
  orders: number;
  revenue: number;
  pendingShipments: number;
  listingStatus: { status: string; count: number }[];
  monthly: { month: string; orders: number; revenue: number }[];
  recentOrders: Order[];
}

export default function SellerOverview() {
  const { data, error, reload } = useApi<Stats>("/analytics/seller");
  if (!data) return <Pending error={error} />;
  const count = (status: string) => data.listingStatus.find((item) => item.status === status)?.count ?? 0;

  return (
    <>
      <h1 className="text-3xl">Overview</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Active listings" value={count("active")} />
        <StatCard label="Pending listings" value={count("pending")} />
        <StatCard label="Sold listings" value={count("sold")} />
        <StatCard label="Orders received" value={data.orders} />
        <StatCard label="Sales revenue" value={formatPrice(data.revenue)} />
        <StatCard label="Pending shipments" value={data.pendingShipments} />
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <BarCard title="Monthly revenue (৳)" data={data.monthly} xKey="month" yKey="revenue" />
        <BarCard title="Monthly orders" data={data.monthly} xKey="month" yKey="orders" />
      </div>
      <h2 className="text-xl">Recent orders</h2>
      <SalesTable orders={data.recentOrders} onChange={reload} />
    </>
  );
}
