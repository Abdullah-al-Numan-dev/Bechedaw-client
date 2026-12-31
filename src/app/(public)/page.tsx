import { Button } from "@/components/ui/button";

export default async function Home() {
  const response = await fetch(`${process.env.API_URL}/api/v1/categories`, { cache: "no-store" });
  const { data } = (await response.json()) as { data: { _id: string; name: string }[] };

  return (
    <main className="brand min-h-screen">
      <div className="container-page space-y-6 py-24">
        <h1 className="text-5xl">Bechedaw is connected</h1>
        <p className="text-muted-foreground">{data.map((category) => category.name).join(", ")}</p>
        <Button size="lg">Explore listings</Button>
      </div>
    </main>
  );
}