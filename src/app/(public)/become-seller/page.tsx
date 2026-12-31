import { redirect } from "next/navigation";
import { SellerApplication } from "@/components/auth/SellerApplication";
import { requireUser } from "@/lib/session";

export default async function BecomeSellerPage() {
  const user = await requireUser(["user", "seller"]);
  if (user.role === "seller" && user.sellerStatus === "approved") redirect("/dashboard/seller");

  return (
    <main className="container-page max-w-lg py-12">
      <h1 className="mb-6 text-4xl">Become a seller</h1>
      <SellerApplication />
    </main>
  );
}