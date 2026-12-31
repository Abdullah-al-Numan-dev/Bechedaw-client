"use client";

import { useState } from "react";
import { Pager, Pending } from "@/components/dashboard/Parts";
import { SalesTable } from "@/components/dashboard/SalesTable";
import { useApi } from "@/hooks/useApi";
import type { Order } from "@/types";

export default function SalesPage() {
  const [page, setPage] = useState(1);
  const { data, meta, error, reload } = useApi<Order[]>(`/orders/sales?page=${page}`);

  return (
    <>
      <h1 className="text-3xl">My sales</h1>
      {data ? <SalesTable orders={data} onChange={reload} /> : <Pending error={error} />}
      {meta && <Pager page={page} totalPages={meta.totalPages} onChange={setPage} />}
    </>
  );
}
