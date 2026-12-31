"use client";

import { use } from "react";
import { ListingForm, type OwnListing } from "@/components/dashboard/ListingForm";
import { Pending } from "@/components/dashboard/Parts";
import { useApi } from "@/hooks/useApi";

export default function EditListing({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data, error } = useApi<OwnListing>(`/listings/mine/${id}`);
  if (!data) return <Pending error={error} />;

  return (
    <>
      <h1 className="text-3xl">Edit listing</h1>
      <ListingForm listing={data} />
    </>
  );
}
