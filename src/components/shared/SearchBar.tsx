"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";

export function SearchBar({ onSearch }: { onSearch?: () => void }) {
  const router = useRouter();

  return (
    <form
      role="search"
      className="relative w-full"
      onSubmit={(event) => {
        event.preventDefault();
        const query = String(new FormData(event.currentTarget).get("search")).trim();
        router.push(query ? `/listings?search=${encodeURIComponent(query)}` : "/listings");
        onSearch?.();
      }}
    >
      <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
      <Input name="search" aria-label="Search products" placeholder="Search products" className="pl-9" />
    </form>
  );
}