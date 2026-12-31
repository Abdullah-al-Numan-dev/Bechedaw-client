import { CircleCheck, CircleX } from "lucide-react";
import Link from "next/link";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { Button } from "@/components/ui/button";
import { getUser } from "@/lib/session";

const results = {
  success: { title: "Payment successful", message: "Your order is confirmed. The seller has been notified." },
  failed: { title: "Payment not completed", message: "Check your orders before trying again." },
  cancelled: { title: "Payment cancelled", message: "You can check out again while the item is available." },
};

export default async function PaymentResult({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const key = status === "success" || status === "cancelled" ? status : "failed";
  const user = await getUser();
  const orders = user?.role === "seller" ? "/dashboard/seller/purchases" : "/dashboard/user/orders";
  const Icon = key === "success" ? CircleCheck : CircleX;

  return (
    <div className="pt-10">
      <Icon className={`mx-auto size-16 ${key === "success" ? "text-primary" : "text-destructive"}`} aria-hidden />
      <StatusMessage {...results[key]}>
        <Button variant="outline" asChild>
          <Link href={orders}>View my orders</Link>
        </Button>
      </StatusMessage>
    </div>
  );
}