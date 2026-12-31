"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { useFilters } from "@/hooks/useFilters";
import { act } from "@/lib/act";
import { ConfirmButton } from "./ConfirmButton";
import { Search, Select } from "./Controls";
import { DataTable } from "./DataTable";
import { Pager, Pending, StatusBadge } from "./Parts";

interface Row { _id: string; name: string; email: string; role: string; sellerStatus?: string; isBanned: boolean }

export function UsersTable({ sellersOnly = false }: { sellersOnly?: boolean }) {
  const filters = useFilters();
  const role = sellersOnly ? "&role=seller" : "";
  const { data, meta, error, reload } = useApi<Row[]>(`/users?${filters.query}${role}`);

  return (
    <>
      <div className="flex flex-wrap gap-3">
        <Search onChange={(value) => filters.set("search", value)} />
        {sellersOnly ? (
          <Select label="All seller statuses" options={["pending", "approved", "rejected"]} onChange={(value) => filters.set("sellerStatus", value)} />
        ) : (
          <Select label="All roles" options={["admin", "user", "seller"]} onChange={(value) => filters.set("role", value)} />
        )}
      </div>
      {!data ? <Pending error={error} /> : (
        <DataTable rows={data} columns={[
          ["Name", (row) => <Link href={`/dashboard/admin/users/${row._id}`} className="font-bold underline">{row.name}</Link>],
          ["Email", (row) => row.email],
          ["Role", (row) => row.role],
          ["Seller status", (row) => (row.sellerStatus ? <StatusBadge status={row.sellerStatus} /> : "None")],
          ["Actions", (row) => row.role !== "admin" && (
            <div className="flex flex-wrap gap-2">
              {row.sellerStatus !== "approved" && (
                <ConfirmButton label="Make seller" message={`Approve ${row.name} as a seller.`} onConfirm={() => act(`/users/${row._id}/promote`, "PATCH", undefined, reload)} />
              )}
              {row.sellerStatus === "approved" && (
                <ConfirmButton label="Suspend" message="Their listings will be hidden." onConfirm={() => act(`/users/${row._id}/suspend`, "PATCH", undefined, reload)} />
              )}
              {row.isBanned ? (
                <Button variant="outline" onClick={() => act(`/users/${row._id}/ban`, "PATCH", { isBanned: false }, reload)}>Unban</Button>
              ) : (
                <ConfirmButton label="Ban" message={`${row.name} will be signed out.`} onConfirm={() => act(`/users/${row._id}/ban`, "PATCH", { isBanned: true }, reload)} />
              )}
            </div>
          )],
        ]} />
      )}
      {meta && <Pager page={filters.page} totalPages={meta.totalPages} onChange={filters.setPage} />}
    </>
  );
}
