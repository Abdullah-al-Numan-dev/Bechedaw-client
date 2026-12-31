"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { ConfirmButton } from "@/components/dashboard/ConfirmButton";
import { Empty, Pager, Pending, StatusBadge } from "@/components/dashboard/Parts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import { formatPrice } from "@/lib/format";

interface Row { _id: string; title: string; price: number; status: string; views: number; createdAt: string }

export default function MyListings() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const query = new URLSearchParams({ search, status, page: String(page) });
  const { data, meta, error, reload } = useApi<Row[]>(`/listings/mine?${query}`);

  const remove = async (id: string) => {
    try {
      await api(`/listings/${id}`, { method: "DELETE", auth: true });
      toast.success("Listing deleted");
      reload();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not delete");
    }
  };

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-3xl">My listings</h1>
        <Button asChild><Link href="/dashboard/seller/listings/create">Create listing</Link></Button>
      </div>
      <div className="flex flex-wrap gap-3">
        <Input aria-label="Search listings" placeholder="Search" className="max-w-xs" value={search}
          onChange={(event) => { setSearch(event.target.value); setPage(1); }} />
        <select aria-label="Status" value={status} className="h-9 rounded-md border bg-card px-3 text-sm"
          onChange={(event) => { setStatus(event.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          {["active", "pending", "sold", "rejected"].map((value) => <option key={value}>{value}</option>)}
        </select>
      </div>
      {!data ? <Pending error={error} /> : !data.length ? <Empty>No listings found.</Empty> : (
        <div className="overflow-x-auto rounded-xl border bg-card">
          <table className="w-full min-w-175 text-left text-sm">
            <thead className="bg-muted">
              <tr>{["Title", "Price", "Status", "Views", "Created", "Actions"].map((head) => <th key={head} className="p-3">{head}</th>)}</tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr key={item._id} className="border-t">
                  <td className="p-3 font-bold">{item.title}</td>
                  <td className="p-3">{formatPrice(item.price)}</td>
                  <td className="p-3"><StatusBadge status={item.status} /></td>
                  <td className="p-3">{item.views}</td>
                  <td className="p-3">{new Date(item.createdAt).toLocaleDateString("en-GB")}</td>
                  <td className="flex gap-2 p-3">
                    {item.status !== "sold" && (
                      <Button variant="outline" asChild><Link href={`/dashboard/seller/listings/${item._id}/edit`}>Edit</Link></Button>
                    )}
                    <ConfirmButton label="Delete" message="Order history is kept." onConfirm={() => remove(item._id)} />
                  </td>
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
