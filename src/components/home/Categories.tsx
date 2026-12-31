import Image from "next/image";
import Link from "next/link";
import { serverFetch } from "@/lib/server-api";
import type { Category } from "@/types";

export async function Categories() {
  const categories = await serverFetch<Category[]>("/categories");
  if (!categories?.length) return <p>No categories available right now.</p>;

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
      {categories.map((category) => (
        <Link
          key={category._id}
          href={`/listings?category=${category._id}`}
          className="overflow-hidden rounded-xl border bg-card transition-transform hover:-translate-y-1"
        >
          <div className="relative aspect-square">
            <Image
              src={category.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 16vw, 50vw"
              unoptimized={category.image.includes("placehold.co")}
              className="object-cover"
            />
          </div>
          <p className="p-3 text-center font-bold">{category.name}</p>
        </Link>
      ))}
    </div>
  );
}