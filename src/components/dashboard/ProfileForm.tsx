"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Field } from "@/components/shared/Field";
import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/upload";
import { Pending } from "./Parts";

type Profile = Record<"name" | "email" | "role" | "phone" | "address" | "businessName" | "businessDescription", string | undefined>;

export function ProfileForm() {
  const { data, error } = useApi<Profile>("/users/me");
  const { refetch } = authClient.useSession();
  const [saving, setSaving] = useState(false);
  if (!data) return <Pending error={error} />;

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const file = form.get("photo") as File;
    form.delete("photo");
    // Empty fields are left unchanged
    const body: Record<string, FormDataEntryValue> = Object.fromEntries([...form].filter(([, value]) => value !== ""));

    setSaving(true);
    try {
      if (file.size) body.profileImage = await uploadImage(file);
      await api("/users/me", { method: "PATCH", auth: true, body: JSON.stringify(body) });
      await refetch();
      toast.success("Profile updated");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="max-w-lg space-y-4">
      <h1 className="text-3xl">Profile</h1>
      <p className="text-muted-foreground">{data.email}</p>
      <Field label="Name" name="name" defaultValue={data.name} required minLength={2} />
      <Field label="Phone" name="phone" defaultValue={data.phone} pattern="\+?[0-9]{10,15}" />
      <Field label="Address" name="address" defaultValue={data.address} />
      {data.role === "seller" && (
        <>
          <Field label="Business name" name="businessName" defaultValue={data.businessName} />
          <Field label="Business description" name="businessDescription" defaultValue={data.businessDescription} />
        </>
      )}
      <Field label="New profile photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" />
      <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save changes"}</Button>
    </form>
  );
}