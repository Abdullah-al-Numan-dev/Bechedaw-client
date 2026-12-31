import Link from "next/link";
import { Button } from "@/components/ui/button";

interface Props {
  page: number;
  totalPages: number;
  path: string;
  values: Record<string, string>;
}

export function Pagination({ page, totalPages, path, values }: Props) {
  if (totalPages <= 1) return null;
  const href = (target: number) => `${path}?${new URLSearchParams({ ...values, page: String(target) })}`;

  return (
    <nav aria-label="Pagination" className="mt-10 flex justify-center gap-2">
      {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
        <Button key={number} variant={number === page ? "default" : "outline"} size="icon" asChild>
          <Link href={href(number)} aria-current={number === page ? "page" : undefined}>{number}</Link>
        </Button>
      ))}
    </nav>
  );
}