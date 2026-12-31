import { Tag } from "lucide-react";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-heading text-2xl font-extrabold">
      <Tag className="size-6 text-peach" aria-hidden />
      Bechedaw.com
    </Link>
  );
}