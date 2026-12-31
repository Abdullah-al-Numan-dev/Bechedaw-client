"use client";

import Image from "next/image";
import { ConfirmButton } from "@/components/dashboard/ConfirmButton";
import { Search, Select } from "@/components/dashboard/Controls";
import { DataTable } from "@/components/dashboard/DataTable";
import { Pager, Pending, StatusBadge } from "@/components/dashboard/Parts";
import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { useFilters } from "@/hooks/useFilters";
import { act } from "@/lib/act";
import { formatPrice } from "@/lib/format";

interface Row {
  _id: string; title: string; description: string; images: string[]; price: number;
  status: string; isFeatured: boolean; sellerId: { name: string } | null;
}

export default function AdminListings() {
  const filters = useFilters();
  const { data, meta, error, reload } = useApi<Row[]>(`/listings/manage?${filters.query}`);
  const update = (path: string, body: object) => act(`/listings/${path}`, "PATCH", body, reload);

  return (
    <>
      <h1 className="text-3xl">Listings</h1>
      <div className="flex flex-wrap gap-3">
        <Search onChange={(value) => filters.set("search", value)} />
        <Select label="All statuses" options={["pending", "active", "sold", "rejected"]} onChange={(value) => filters.set("status", value)} />
        <Select label="Newest first" options={["price_asc", "price_desc", "popular"]} onChange={(value) => filters.set("sort", value)} />
      </div>
      {!data ? <Pending error={error} /> : (
        <DataTable rows={data} columns={[
          ["Listing", (row) => (
            <details className="max-w-sm">
              <summary className="cursor-pointer font-bold">{row.title}</summary>
              <p className="my-2">{row.description}</p>
              <div className="flex flex-wrap gap-2">
                {row.images.map((image) => <Image key={image} src={image} alt={row.title} width={96} height={72} unoptimized={image.includes("placehold.co")} className="rounded-md object-cover" />)}
              </div>
            </details>
          )],
          ["Seller", (row) => row.sellerId?.name],
          ["Price", (row) => formatPrice(row.price)],
          ["Status", (row) => <StatusBadge status={row.status} />],
          ["Actions", (row) => (
            <div className="flex flex-wrap gap-2">
              {row.status === "pending" && (
                <>
                  <Button onClick={() => update(`${row._id}/review`, { status: "approved" })}>Approve</Button>
                  <Button variant="destructive" onClick={() => update(`${row._id}/review`, { status: "rejected" })}>Reject</Button>
                </>
              )}
              {row.status === "active" && (
                <Button variant="outline" onClick={() => update(`${row._id}/feature`, { isFeatured: !row.isFeatured })}>
                  {row.isFeatured ? "Unfeature" : "Feature"}
                </Button>
              )}
              <ConfirmButton label="Remove" message="The seller will be notified." onConfirm={() => act(`/listings/${row._id}`, "DELETE", undefined, reload)} />
            </div>
          )],
        ]} />
      )}
      {meta && <Pager page={filters.page} totalPages={meta.totalPages} onChange={filters.setPage} />}
    </>
  );
}
