"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { authClient } from "@/lib/auth-client";
import { Logo } from "./Logo";
import { SearchBar } from "./SearchBar";
import { UserMenu } from "./UserMenu";

const links = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Browse Listings" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { data: session, isPending } = authClient.useSession();

  const authButtons = (
    <>
      <Button variant="ghost" asChild>
        <Link href="/login" onClick={() => setOpen(false)}>Login</Link>
      </Button>
      <Button asChild>
        <Link href="/register" onClick={() => setOpen(false)}>Register</Link>
      </Button>
    </>
  );

  return (
    <header className="brand sticky top-0 z-50 border-b">
      <div className="container-page flex h-16 items-center gap-4">
        <Logo />
        <div className="ml-auto hidden max-w-sm flex-1 md:block">
          <SearchBar />
        </div>
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          {isPending ? (
            <Skeleton className="size-9 rounded-full" />
          ) : session ? (
            <UserMenu user={session.user} />
          ) : (
            <div className="hidden gap-2 sm:flex">{authButtons}</div>
          )}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-4 px-4">
                <SearchBar onSearch={() => setOpen(false)} />
                {links.map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="font-semibold">
                    {link.label}
                  </Link>
                ))}
                {!session && <div className="flex gap-2 sm:hidden">{authButtons}</div>}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <nav className="container-page hidden gap-6 pb-3 text-sm lg:flex">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={pathname === link.href ? "page" : undefined}
            className="font-semibold text-muted-foreground hover:text-foreground aria-[current=page]:text-peach"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}