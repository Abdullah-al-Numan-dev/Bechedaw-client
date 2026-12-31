import Link from "next/link";
import { Button } from "@/components/ui/button";

interface Props {
  title: string;
  message: string;
  children?: React.ReactNode;
}

export function StatusMessage({ title, message, children }: Props) {
  return (
    <main className="container-page flex min-h-[60vh] flex-col items-center justify-center gap-4 py-16 text-center">
      <h1 className="text-4xl">{title}</h1>
      <p className="max-w-md text-muted-foreground">{message}</p>
      <div className="flex gap-3">
        {children}
        <Button asChild>
          <Link href="/">Back to home</Link>
        </Button>
      </div>
    </main>
  );
}