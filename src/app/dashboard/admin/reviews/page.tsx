"use client";

import { ConfirmButton } from "@/components/dashboard/ConfirmButton";
import { DataTable } from "@/components/dashboard/DataTable";
import { Pager, Pending } from "@/components/dashboard/Parts";
import { useApi } from "@/hooks/useApi";
import { useFilters } from "@/hooks/useFilters";
import { act } from "@/lib/act";
import type { Review } from "@/types";

export default function AdminReviews() {
  const filters = useFilters();
  const { data, meta, error, reload } = useApi<Review[]>(`/reviews?${filters.query}`);

  return (
    <>
      <h1 className="text-3xl">Reviews</h1>
      {!data ? <Pending error={error} /> : (
        <DataTable rows={data} columns={[
          ["Reviewer", (row) => row.reviewerId?.name],
          ["Item", (row) => row.listingId?.title],
          ["Rating", (row) => `${row.rating}/5`],
          ["Comment", (row) => row.comment],
          ["Action", (row) => <ConfirmButton label="Remove" message="This review is deleted permanently." onConfirm={() => act(`/reviews/${row._id}`, "DELETE", undefined, reload)} />],
        ]} />
      )}
      {meta && <Pager page={filters.page} totalPages={meta.totalPages} onChange={filters.setPage} />}
    </>
  );
}
