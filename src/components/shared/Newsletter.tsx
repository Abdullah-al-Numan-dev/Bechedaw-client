"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  return (
    <form
      className="flex gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        event.currentTarget.reset();
        toast.info("The newsletter is coming soon.");
      }}
    >
      <Input type="email" required aria-label="Email address" placeholder="Your email" />
      <Button type="submit">Subscribe</Button>
    </form>
  );
}