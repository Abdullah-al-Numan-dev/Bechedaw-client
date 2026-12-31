"use client";

import { BarCard } from "@/components/dashboard/BarCard";
import { DataTable } from "@/components/dashboard/DataTable";
import { Pending, StatCard } from "@/components/dashboard/Parts";
import { useApi } from "@/hooks/useApi";
import { formatPrice } from "@/lib/format";

interface Seller { _id: string; name: string; businessName?: string; totalListings: number; totalOrders: number; revenue: number }
interface Stats {
  totalUsers: number; sellers: number; totalOrders: number; totalRevenue: number; pendingApplications: number;
  listingStatus: { status: string; count: number }[];
  monthlyOrders: object[]; monthlyListings: object[]; popularCategories: object[]; approvalTrends: object[];
  topSellers: Seller[];
}

export default function AdminOverview() {
  const { data, error } = useApi<Stats>("/analytics/admin");
  if (!data) return <Pending error={error} />;

  return (
    <>
      <h1 className="text-3xl">Platform overview</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Users" value={data.totalUsers} />
        <StatCard label="Sellers" value={data.sellers} />
        <StatCard label="Orders" value={data.totalOrders} />
        <StatCard label="Revenue" value={formatPrice(data.totalRevenue)} />
        <StatCard label="Pending applications" value={data.pendingApplications} />
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <BarCard title="Monthly revenue (৳)" data={data.monthlyOrders} xKey="month" yKey="revenue" />
        <BarCard title="Monthly orders" data={data.monthlyOrders} xKey="month" yKey="orders" />
        <BarCard title="Monthly listings" data={data.monthlyListings} xKey="month" yKey="listings" />
        <BarCard title="Listings by status" data={data.listingStatus} xKey="status" yKey="count" />
        <BarCard title="Popular categories" data={data.popularCategories} xKey="name" yKey="listings" />
        <BarCard title="Approved applications" data={data.approvalTrends} xKey="month" yKey="approved" />
      </div>
      <h2 className="text-xl">Top sellers</h2>
      <DataTable rows={data.topSellers} columns={[
        ["Seller", (row) => row.businessName ?? row.name],
        ["Listings", (row) => row.totalListings],
        ["Orders", (row) => row.totalOrders],
        ["Revenue", (row) => formatPrice(row.revenue)],
      ]} />
    </>
  );
}
