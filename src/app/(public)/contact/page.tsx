"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ContactPage() {
  return (
    <main className="container-page max-w-xl py-12">
      <h1 className="mb-3 text-4xl">Contact us</h1>
      <p className="mb-8 text-muted-foreground">Sending opens your email app with the message filled in.</p>
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const query = `subject=${encodeURIComponent(String(data.get("subject")))}&body=${encodeURIComponent(String(data.get("message")))}`;
          window.location.href = `mailto:support@bechedaw.com?${query}`;
        }}
      >
        <div className="space-y-2">
          <Label htmlFor="subject">Subject</Label>
          <Input id="subject" name="subject" required minLength={3} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="message">Message</Label>
          <textarea id="message" name="message" required minLength={10} rows={6} className="w-full rounded-md border border-input bg-card p-3 text-sm" />
        </div>
        <Button type="submit">Send message</Button>
      </form>
    </main>
  );
}