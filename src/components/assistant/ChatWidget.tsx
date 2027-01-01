"use client";

import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { api } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { Listing } from "@/types";

interface Message {
  role: "user" | "assistant";
  text: string;
  listings?: Listing[];
}

export function ChatWidget() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const send = async (event: React.FormEvent) => {
    event.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const next: Message[] = [...messages, { role: "user", text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const { data } = await api<{ reply: string; listings: Listing[] }>("/assistant/chat", {
        method: "POST",
        body: JSON.stringify({
          messages: next.slice(-9).map((message) => ({ role: message.role, text: message.text.slice(0, 1500) })),
        }),
      });
      setMessages([...next, { role: "assistant", text: data.reply, listings: data.listings }]);
    } catch (error) {
      setMessages(messages);
      setInput(text);
      toast.error(error instanceof Error ? error.message : "The assistant is unavailable");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button size="lg" className="fixed right-4 bottom-4 z-40 rounded-full shadow-lg">
          <MessageCircle aria-hidden /> Ask Bechedaw
        </Button>
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Bechedaw Assistant</SheetTitle>
        </SheetHeader>
        <div className="flex-1 space-y-3 overflow-y-auto px-4" aria-live="polite">
          {!messages.length && (
            <p className="text-muted-foreground">Try: I need a used iPhone under 30,000 BDT in Dhaka.</p>
          )}
          {messages.map((message, index) => (
            <div key={index} className={message.role === "user" ? "ml-8 rounded-lg bg-primary p-3 text-primary-foreground" : "mr-8 rounded-lg bg-muted p-3"}>
              <p className="whitespace-pre-line">{message.text}</p>
              {message.listings?.map((listing) => (
                <Link key={listing._id} href={`/listings/${listing._id}`} className="mt-2 block rounded-md border bg-card p-2 text-sm font-bold">
                  {listing.title} · {formatPrice(listing.price)}
                </Link>
              ))}
            </div>
          ))}
          {loading && <p className="animate-pulse text-muted-foreground">Looking for matches...</p>}
        </div>
        <form onSubmit={send} className="flex gap-2 p-4">
          <Input value={input} onChange={(event) => setInput(event.target.value)} maxLength={1500} aria-label="Message" placeholder="What are you looking for?" />
          <Button type="submit" disabled={loading || !input.trim()}>Send</Button>
        </form>
      </SheetContent>
    </Sheet>
  );
}
