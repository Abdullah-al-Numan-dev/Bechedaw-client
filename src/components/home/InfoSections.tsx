import { PackageCheck, Search, ShieldCheck, UserPlus } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";

const steps = [
  { Icon: UserPlus, title: "Create your account", text: "Join as a buyer or a seller." },
  { Icon: Search, title: "List or browse", text: "Post your item or find one you need." },
  { Icon: ShieldCheck, title: "Pay securely", text: "Complete payment through SSLCommerz." },
  { Icon: PackageCheck, title: "Receive and review", text: "Confirm delivery and rate the seller." },
];

const benefits = [
  ["Verified sellers", "An admin checks every seller application."],
  ["Moderated listings", "Listings are reviewed before they appear."],
  ["Secure payments", "Each payment is verified on our server."],
  ["Community reviews", "Only buyers with delivered orders can review."],
  ["AI shopping assistant", "Describe what you need and get real matches."],
];

export function HowItWorks() {
  return (
    <section className="brand">
      <div className="container-page py-16">
        <h2 className="mb-10 text-3xl">How Bechedaw.com works</h2>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ Icon, title, text }, index) => (
            <li key={title}>
              <Reveal delay={index * 0.08}>
                <Icon className="mb-4 size-8 text-peach" aria-hidden />
                <h3 className="mb-1 text-xl">{index + 1}. {title}</h3>
                <p className="text-muted-foreground">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WhyChoose() {
  return (
    <section className="container-page grid gap-8 py-16 lg:grid-cols-[1fr_2fr]">
      <h2 className="text-3xl">Why choose Bechedaw.com?</h2>
      <dl className="divide-y">
        {benefits.map(([title, text]) => (
          <div key={title} className="grid gap-1 py-4 sm:grid-cols-2">
            <dt className="font-heading text-xl font-extrabold">{title}</dt>
            <dd className="text-muted-foreground">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function SellCta() {
  return (
    <section className="bg-secondary">
      <div className="container-page flex flex-col items-start gap-4 py-16">
        <h2 className="text-4xl">Something lying unused at home?</h2>
        <p className="text-muted-foreground">List it and let someone nearby use it again.</p>
        <Button size="lg" asChild>
          <Link href="/register?type=sell">Start Selling</Link>
        </Button>
      </div>
    </section>
  );
}