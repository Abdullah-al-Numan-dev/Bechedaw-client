import { SellerApplication } from "@/components/auth/SellerApplication";

export default function BecomeSellerPage() {
  return (
    <div className="max-w-lg space-y-6">
      <h1 className="text-3xl">Become a seller</h1>
      <SellerApplication />
    </div>
  );
}