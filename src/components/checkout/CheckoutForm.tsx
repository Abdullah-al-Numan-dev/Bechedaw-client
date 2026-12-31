"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Field } from "@/components/shared/Field";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

export function CheckoutForm({ listingId, name }: { listingId: string; name: string }) {
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const shippingAddress = Object.fromEntries(new FormData(event.currentTarget));
    setLoading(true);
    try {
      const order = await api<{ _id: string }>("/orders", {
        method: "POST",
        auth: true,
        body: JSON.stringify({ listingId, shippingAddress }),
      });
      // The server takes the amount from the database
      const payment = await api<{ paymentUrl: string }>("/payments/init", {
        method: "POST",
        auth: true,
        body: JSON.stringify({ orderId: order.data._id }),
      });
      window.location.assign(payment.data.paymentUrl);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Checkout failed");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label="Full name" name="name" defaultValue={name} required minLength={2} />
      <Field label="Phone" name="phone" type="tel" required pattern="\+?[0-9]{10,15}" />
      <Field label="Address" name="address" required minLength={5} />
      <Field label="City" name="city" required minLength={2} />
      <Button type="submit" size="lg" className="w-full" disabled={loading}>
        {loading ? "Opening payment..." : "Continue to payment"}
      </Button>
    </form>
  );
}