"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Field } from "@/components/shared/Field";
import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import { compressImage } from "@/lib/compress";
import type { Category } from "@/types";
import { Pending } from "./Parts";

export interface OwnListing {
  _id: string;
  title: string;
  description: string;
  price: number;
  categoryId: string;
  condition: string;
  location: string;
  images: string[];
  status: string;
}

const control = "w-full rounded-md border border-input bg-card px-3 py-2 text-sm";

export function ListingForm({ listing }: { listing?: OwnListing }) {
  const router = useRouter();
  const categories = useApi<Category[]>("/categories");
  const [kept, setKept] = useState(listing?.images ?? []);
  const [saving, setSaving] = useState(false);
  if (!categories.data) return <Pending error={categories.error} />;

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = new FormData(event.currentTarget);
    const files = (body.getAll("images") as File[]).filter((file) => file.size);
    body.delete("images");

    const total = kept.length + files.length;
    if (total < 1 || total > 4) return toast.error("Add between 1 and 4 photos");
    if (listing) (kept.length ? kept : [""]).forEach((url) => body.append("keepImages", url));

    setSaving(true);
    try {
      for (const file of files) body.append("images", await compressImage(file));
      const { message } = await api(listing ? `/listings/${listing._id}` : "/listings", {
        method: listing ? "PATCH" : "POST",
        body,
        auth: true,
      });
      toast.success(message);
      router.push("/dashboard/seller/listings");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save the listing");
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="max-w-2xl space-y-4">
      <Field label="Title" name="title" defaultValue={listing?.title} required minLength={5} maxLength={100} />
      <label className="block space-y-2 text-sm font-medium">
        Description
        <textarea name="description" defaultValue={listing?.description} required minLength={20} maxLength={2000} rows={5} className={control} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-2 text-sm font-medium">
          Category
          <select name="categoryId" defaultValue={listing?.categoryId ?? ""} required className={control}>
            <option value="" disabled>Choose a category</option>
            {categories.data.map((category) => <option key={category._id} value={category._id}>{category.name}</option>)}
          </select>
        </label>
        <label className="block space-y-2 text-sm font-medium">
          Condition
          <select name="condition" defaultValue={listing?.condition ?? "used"} className={control}>
            {["new", "like-new", "used", "refurbished"].map((value) => <option key={value}>{value}</option>)}
          </select>
        </label>
        <Field label="Price (৳)" name="price" type="number" min={10} defaultValue={listing?.price} required />
        <Field label="Location" name="location" defaultValue={listing?.location} required minLength={2} />
      </div>
      {!!kept.length && (
        <div className="flex flex-wrap gap-3">
          {kept.map((url) => (
            <div key={url} className="space-y-1">
              <div className="relative size-24 overflow-hidden rounded-md border">
                <Image src={url} alt="Current photo" fill sizes="96px" className="object-cover" />
              </div>
              <Button type="button" variant="outline" size="sm" onClick={() => setKept(kept.filter((item) => item !== url))}>Remove</Button>
            </div>
          ))}
        </div>
      )}
      <Field label="Add photos (4 in total)" name="images" type="file" multiple accept="image/jpeg,image/png,image/webp" />
      {listing && <p className="text-sm text-muted-foreground">Saving sends this listing back for admin approval.</p>}
      <Button type="submit" disabled={saving}>{saving ? "Saving..." : listing ? "Save changes" : "Submit for approval"}</Button>
    </form>
  );
}
