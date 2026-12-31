import Form from "next/form";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Category } from "@/types";

const select = "h-9 w-full rounded-md border border-input bg-card px-3 text-sm";
const conditions = ["new", "like-new", "used", "refurbished"];

export function Filters({ categories, values }: { categories: Category[]; values: Record<string, string> }) {
  return (
    <Form action="/listings" key={JSON.stringify(values)} className="grid grid-cols-2 gap-3 self-start lg:grid-cols-1">
      <Input name="search" aria-label="Search" placeholder="Search" defaultValue={values.search} className="col-span-full" />
      <select name="category" aria-label="Category" defaultValue={values.category ?? ""} className={select}>
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category._id} value={category._id}>{category.name}</option>
        ))}
      </select>
      <select name="condition" aria-label="Condition" defaultValue={values.condition ?? ""} className={select}>
        <option value="">Any condition</option>
        {conditions.map((condition) => (
          <option key={condition} value={condition}>{condition}</option>
        ))}
      </select>
      <Input name="minPrice" type="number" min={0} aria-label="Minimum price" placeholder="Min ৳" defaultValue={values.minPrice} />
      <Input name="maxPrice" type="number" min={0} aria-label="Maximum price" placeholder="Max ৳" defaultValue={values.maxPrice} />
      <Input name="location" aria-label="Location" placeholder="Location" defaultValue={values.location} />
      <select name="sort" aria-label="Sort by" defaultValue={values.sort ?? "newest"} className={select}>
        <option value="newest">Newest</option>
        <option value="price_asc">Price: low to high</option>
        <option value="price_desc">Price: high to low</option>
        <option value="popular">Most popular</option>
      </select>
      <Button type="submit">Apply filters</Button>
      <Button variant="outline" asChild>
        <Link href="/listings">Clear</Link>
      </Button>
    </Form>
  );
}