import type { Metadata } from "next";
import { Categories } from "@/components/home/Categories";

export const metadata: Metadata = { title: "Categories" };
export const dynamic = "force-dynamic";

export default function CategoriesPage() {
  return (
    <main className="container-page py-10">
      <h1 className="mb-8 text-4xl">Shop by category</h1>
      <Categories />
    </main>
  );
}