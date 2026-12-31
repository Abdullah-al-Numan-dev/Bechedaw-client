"use client";

import { StatusMessage } from "@/components/shared/StatusMessage";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <StatusMessage title="Something went wrong" message="We couldn't load this page. Please try again.">
      <Button variant="outline" onClick={reset}>Try again</Button>
    </StatusMessage>
  );
}