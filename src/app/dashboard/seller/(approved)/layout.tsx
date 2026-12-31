import { SellerApplication } from "@/components/auth/SellerApplication";
import { requireUser } from "@/lib/session";

export default async function ApprovedLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser(["seller"]);
  if (user.sellerStatus === "approved") return children;

  return (
    <div className="max-w-lg space-y-4">
      <h1 className="text-3xl">Seller approval</h1>
      <p>Selling tools unlock after an admin approves you.</p>
      <SellerApplication />
    </div>
  );
}
