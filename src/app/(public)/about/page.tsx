import type { Metadata } from "next";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <main className="container-page max-w-3xl space-y-4 py-12">
      <h1 className="text-4xl">About Bechedaw.com</h1>
      <p>Buying second-hand through social media groups is risky and hard to search. Bechedaw.com brings it into one organised place.</p>
      <p>Sellers are approved by an admin, listings are checked before they appear, payments are verified, and only real buyers can leave reviews.</p>
    </main>
  );
}