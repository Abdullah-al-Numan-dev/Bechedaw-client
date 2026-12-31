"use client";

import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";

interface Data {
  unread: number;
  items: { _id: string; title: string; message: string; isRead: boolean }[];
}

export function NotificationBell() {
  const { data, reload } = useApi<Data>("/notifications");

  const readAll = async () => {
    await api("/notifications/read-all", { method: "PATCH", auth: true }).catch(() => {});
    reload();
  };

  return (
    <DropdownMenu onOpenChange={(open) => open && reload()}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label={`Notifications, ${data?.unread ?? 0} unread`}>
          <Bell />
          {!!data?.unread && (
            <span className="absolute -top-1 -right-1 rounded-full bg-destructive px-1.5 text-xs text-white">{data.unread}</span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="max-h-96 w-80">
        {!data?.items.length && <p className="p-3 text-sm">No notifications yet.</p>}
        {data?.items.map((item) => (
          <div key={item._id} className={`border-b p-3 text-sm ${item.isRead ? "text-muted-foreground" : ""}`}>
            <p className="font-bold">{item.title}</p>
            <p>{item.message}</p>
          </div>
        ))}
        {!!data?.unread && <DropdownMenuItem onSelect={readAll}>Mark all as read</DropdownMenuItem>}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}