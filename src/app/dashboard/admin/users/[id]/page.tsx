"use client";

import { use } from "react";
import { DataTable } from "@/components/dashboard/DataTable";
import { OrderTable } from "@/components/dashboard/OrderTable";
import { Pending, StatCard } from "@/components/dashboard/Parts";
import { useApi } from "@/hooks/useApi";
import { formatPrice } from "@/lib/format";
import type { Order } from "@/types";

interface Profile { name: string; email: string; role: string; phone?: string; address?: string; businessName?: string }

export default function UserDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const user = useApi<Profile>(`/users/${id}`);
  const bought = useApi<Order[]>(`/orders/manage?buyerId=${id}&limit=50`);
  const sold = useApi<Order[]>(`/orders/manage?sellerId=${id}&limit=50`);
  const listings = useApi<{ _id: string; title: string; price: number; status: string }[]>(`/listings/manage?sellerId=${id}&limit=50`);
  if (!user.data) return <Pending error={user.error} />;

  return (
    <>
      <h1 className="text-3xl">{user.data.name}</h1>
      <p>{user.data.email} · {user.data.role} · {user.data.phone} {user.data.address}</p>
      {user.data.role === "seller" && <StatCard label={`Listings by ${user.data.businessName ?? user.data.name}`} value={listings.meta?.total ?? 0} />}
      {user.data.role === "seller" && (
        <DataTable rows={listings.data ?? []} columns={[
          ["Listing", (row) => row.title],
          ["Price", (row) => formatPrice(row.price)],
          ["Status", (row) => row.status],
        ]} />
      )}
      <h2 className="text-xl">Purchases</h2>
      {bought.data ? <OrderTable orders={bought.data} basePath="/dashboard/admin/orders" /> : <Pending error={bought.error} />}
      <h2 className="text-xl">Sales</h2>
      {sold.data ? <OrderTable orders={sold.data} basePath="/dashboard/admin/orders" /> : <Pending error={sold.error} />}
    </>
  );
}
