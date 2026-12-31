import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms" };

const terms = [
  "Sellers need admin approval, and every listing is reviewed before publication.",
  "Sellers must describe the condition of their items honestly.",
  "Checkout holds an item for 30 minutes while you pay.",
  "Refunds for paid orders are handled by an admin.",
  "Reviews are allowed only for delivered orders. Abusive reviews are removed.",
  "Accounts that break these terms may be suspended or banned.",
];

export default function TermsPage() {
  return (
    <main className="container-page max-w-3xl py-12">
      <h1 className="mb-6 text-4xl">Terms of use</h1>
      <ol className="list-decimal space-y-3 pl-5">
        {terms.map((term) => (
          <li key={term}>{term}</li>
        ))}
      </ol>
    </main>
  );
}