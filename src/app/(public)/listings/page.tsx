import type { Metadata } from "next";
import { Filters } from "@/components/listing/Filters";
import { ListingCard } from "@/components/listing/ListingCard";
import { Pagination } from "@/components/shared/Pagination";
import { serverFetch, serverFetchPage } from "@/lib/server-api";
import type { Category, Listing } from "@/types";

export const metadata: Metadata = { title: "Browse Listings" };

export default async function ListingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const values = await searchParams;
  const [result, categories] = await Promise.all([
    serverFetchPage<Listing[]>(`/listings?${new URLSearchParams(values)}`),
    serverFetch<Category[]>("/categories"),
  ]);

  return (
    <main className="container-page py-10">
      <h1 className="mb-8 text-4xl">Browse listings</h1>
      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <Filters categories={categories ?? []} values={values} />
        <section>
          {!result ? (
            <p>We couldn&apos;t load listings. Check your filters and try again.</p>
          ) : !result.data.length ? (
            <p>No listings match these filters. Try widening your search.</p>
          ) : (
            <>
              <p className="mb-4 text-muted-foreground">{result.meta.total} items found</p>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {result.data.map((listing) => (
                  <ListingCard key={listing._id} listing={listing} />
                ))}
              </div>
              <Pagination page={result.meta.page} totalPages={result.meta.totalPages} path="/listings" values={values} />
            </>
          )}
        </section>
      </div>
    </main>
  );
}