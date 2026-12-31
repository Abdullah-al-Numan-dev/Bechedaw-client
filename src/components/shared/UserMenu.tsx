"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { clearToken } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

interface Props {
  user: { name: string; image?: string | null; role?: string | null };
}

export function UserMenu({ user }: Props) {
  const router = useRouter();
  const role = user.role ?? "user";
  const base = `/dashboard/${role}`;
  const orders = role === "seller" ? `${base}/purchases` : `${base}/orders`;

  const links = [
    { href: base, label: "Dashboard" },
    ...(role === "seller" ? [{ href: `${base}/listings`, label: "My Listings" }] : []),
    { href: orders, label: role === "admin" ? "All Orders" : "My Orders" },
    { href: `${base}/profile`, label: "Profile Settings" },
  ];

  const logout = async () => {
    await authClient.signOut();
    clearToken();
    router.push("/");
    router.refresh();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label="Open account menu" className="rounded-full">
        <Avatar>
          <AvatarImage src={user.image ?? undefined} alt={user.name} />
          <AvatarFallback className="bg-peach font-bold text-forest-deep">
            {user.name.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel>{user.name}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {links.map((link) => (
          <DropdownMenuItem key={link.href} asChild>
            <Link href={link.href}>{link.label}</Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={logout}>Logout</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}