import { Suspense } from "react";
import { Categories } from "@/components/home/Categories";
import { FeaturedListings, FeaturedSkeleton } from "@/components/home/FeaturedListings";
import { Hero } from "@/components/home/Hero";
import { HowItWorks, SellCta, WhyChoose } from "@/components/home/InfoSections";
import { Testimonials } from "@/components/home/Testimonials";
import { Skeleton } from "@/components/ui/skeleton";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main>
      <Hero />
      <section className="container-page py-16">
        <h2 className="mb-8 text-3xl">Featured listings</h2>
        <Suspense fallback={<FeaturedSkeleton />}>
          <FeaturedListings />
        </Suspense>
      </section>
      <section className="container-page pb-16">
        <h2 className="mb-8 text-3xl">Popular categories</h2>
        <Suspense fallback={<Skeleton className="h-48 rounded-xl" />}>
          <Categories />
        </Suspense>
      </section>
      <HowItWorks />
      <WhyChoose />
      <Suspense fallback={null}>
        <Testimonials />
      </Suspense>
      <SellCta />
    </main>
  );
}