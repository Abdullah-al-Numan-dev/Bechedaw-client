"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ConfirmButton } from "@/components/dashboard/ConfirmButton";
import { DataTable } from "@/components/dashboard/DataTable";
import { Pending } from "@/components/dashboard/Parts";
import { Field } from "@/components/shared/Field";
import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { act } from "@/lib/act";
import { uploadImage } from "@/lib/upload";
import type { Category } from "@/types";

type Row = Category & { isActive: boolean };

export default function AdminCategories() {
  const { data, error, reload } = useApi<Row[]>("/categories/all");
  const [editing, setEditing] = useState<Row | null>(null);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const file = values.get("photo") as File;
    try {
      const image = file.size ? await uploadImage(file) : editing?.image;
      const body = { name: values.get("name"), description: values.get("description"), isActive: values.has("isActive"), image };
      await act(editing ? `/categories/${editing._id}` : "/categories", editing ? "PATCH" : "POST", body, () => {
        form.reset();
        setEditing(null);
        reload();
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Upload failed");
    }
  };

  return (
    <>
      <h1 className="text-3xl">Categories</h1>
      <form key={editing?._id ?? "new"} onSubmit={submit} className="max-w-lg space-y-3 rounded-xl border bg-card p-4">
        <Field label="Name" name="name" defaultValue={editing?.name} required minLength={2} />
        <Field label="Description" name="description" defaultValue={editing?.description} required minLength={10} />
        <Field label="Image" name="photo" type="file" accept="image/jpeg,image/png,image/webp" required={!editing} />
        <label className="flex gap-2 text-sm"><input type="checkbox" name="isActive" defaultChecked={editing?.isActive ?? true} />Active</label>
        <div className="flex gap-2">
          <Button type="submit">{editing ? "Save category" : "Add category"}</Button>
          {editing && <Button type="button" variant="outline" onClick={() => setEditing(null)}>Cancel</Button>}
        </div>
      </form>
      {!data ? <Pending error={error} /> : (
        <DataTable rows={data} columns={[
          ["Name", (row) => row.name],
          ["Description", (row) => row.description],
          ["Active", (row) => (row.isActive ? "Yes" : "No")],
          ["Actions", (row) => (
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setEditing(row)}>Edit</Button>
              <ConfirmButton label="Delete" message="Categories with listings can't be deleted." onConfirm={() => act(`/categories/${row._id}`, "DELETE", undefined, reload)} />
            </div>
          )],
        ]} />
      )}
    </>
  );
}
