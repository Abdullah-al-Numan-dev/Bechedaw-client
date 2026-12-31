import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function Pending({ error }: { error?: string }) {
  return error ? <p role="alert" className="text-destructive">{error}</p> : <Skeleton className="h-64 rounded-xl" />;
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">{children}</p>;
}

export function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border bg-card p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="font-heading text-3xl font-extrabold">{value}</p>
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const bad = ["cancelled", "failed", "rejected", "refunded"].includes(status);
  return <Badge variant={bad ? "destructive" : "secondary"} className="capitalize">{status}</Badge>;
}

export function Pager({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (page: number) => void }) {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-center gap-3">
      <Button variant="outline" disabled={page <= 1} onClick={() => onChange(page - 1)}>Previous</Button>
      <span className="text-sm">{page} of {totalPages}</span>
      <Button variant="outline" disabled={page >= totalPages} onClick={() => onChange(page + 1)}>Next</Button>
    </div>
  );
}