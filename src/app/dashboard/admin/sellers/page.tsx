"use client";

import { toast } from "sonner";
import { Empty, Pending } from "@/components/dashboard/Parts";
import { UsersTable } from "@/components/dashboard/UsersTable";
import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { act } from "@/lib/act";
import { api } from "@/lib/api";

interface Application { _id: string; businessName: string; businessDescription: string; userId: { name: string; email: string } | null }

export default function SellersPage() {
  const { data, error, reload } = useApi<Application[]>("/seller-applications?status=pending&limit=50");

  const viewDocument = async (id: string) => {
    try {
      const result = await api<{ documentUrl: string }>(`/seller-applications/${id}`, { auth: true });
      window.location.assign(result.data.documentUrl);
    } catch {
      toast.error("Could not open the document");
    }
  };

  return (
    <>
      <h1 className="text-3xl">Sellers</h1>
      <h2 className="text-xl">Pending applications</h2>
      {!data ? <Pending error={error} /> : !data.length ? <Empty>No applications are waiting.</Empty> : data.map((item) => (
        <article key={item._id} className="rounded-xl border bg-card p-4">
          <h3 className="text-lg">{item.businessName}</h3>
          <p className="text-sm">{item.userId?.name} · {item.userId?.email}</p>
          <p className="my-2 text-muted-foreground">{item.businessDescription}</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => viewDocument(item._id)}>Download document</Button>
            <Button onClick={() => act(`/seller-applications/${item._id}/review`, "PATCH", { status: "approved" }, reload)}>Approve</Button>
            <Button variant="destructive" onClick={() => act(`/seller-applications/${item._id}/review`, "PATCH", { status: "rejected" }, reload)}>Reject</Button>
          </div>
        </article>
      ))}
      <h2 className="text-xl">All sellers</h2>
      <UsersTable sellersOnly />
    </>
  );
}
