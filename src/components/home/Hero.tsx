import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="brand">
      <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-2">
        <Reveal>
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-7xl">Give good things a second home</h1>
            <p className="max-w-md text-lg text-muted-foreground">
              Buy and sell pre-owned goods with approved sellers across Bangladesh.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link href="/register?type=sell">Start Selling</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/listings">Explore Listings</Link>
              </Button>
            </div>
          </div>
        </Reveal>
        <div className="relative aspect-4/3 overflow-hidden rounded-xl">
          <Image
            src="/images/hero.jpg"
            alt="Pre-owned goods at a local market"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}