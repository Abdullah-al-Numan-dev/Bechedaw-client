"use client";

import { Heart, Layers, LayoutDashboard, Package, ShoppingBag, Star, Store, Tag, TrendingUp, User, Users, Wallet, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/shared/Logo";
import { UserMenu } from "@/components/shared/UserMenu";
import { authClient } from "@/lib/auth-client";
import type { SessionUser } from "@/lib/session";
import { NotificationBell } from "./NotificationBell";

type Item = [path: string, label: string, Icon: LucideIcon];

const menus: Record<SessionUser["role"], Item[]> = {
    user: [
        ["", "Overview", LayoutDashboard],
        ["/orders", "My Orders", Package],
        ["/wishlist", "Wishlist", Heart],
        ["/reviews", "My Reviews", Star],
        ["/become-seller", "Become a Seller", Store],
        ["/profile", "Profile", User],
    ],
    seller: [
        ["", "Overview", LayoutDashboard],
        ["/listings", "My Listings", Tag],
        ["/sales", "My Sales", TrendingUp],
        ["/purchases", "My Purchases", ShoppingBag],
        ["/payments", "Payments", Wallet],
        ["/wishlist", "Wishlist", Heart],
        ["/reviews", "My Reviews", Star],
        ["/profile", "Profile", User],
    ],
    admin: [
        ["", "Overview", LayoutDashboard],
        ["/users", "Users", Users],
        ["/sellers", "Sellers", Store],
        ["/listings", "Listings", Tag],
        ["/categories", "Categories", Layers],
        ["/orders", "Orders", Package],
        ["/transactions", "Transactions", Wallet],
        ["/reviews", "Reviews", Star],
        ["/profile", "Profile", User],
    ],
};

export function DashboardShell({ user, children }: { user: SessionUser; children: React.ReactNode }) {
    const pathname = usePathname();
    const { data: session } = authClient.useSession();
    const base = `/dashboard/${user.role}`;

    return (
        <div className="min-h-screen lg:grid lg:grid-cols-[240px_1fr] print:block">
            <aside className="brand space-y-6 p-4 lg:sticky lg:top-0 lg:h-screen print:hidden">
                <Logo />
                <nav className="flex gap-1 overflow-x-auto lg:flex-col">
                    {menus[user.role].map(([path, label, Icon]) => {
                        const href = base + path;
                        const active = path ? pathname.startsWith(href) : pathname === href;
                        return (
                            <Link key={href} href={href} aria-current={active ? "page" : undefined}
                                className="flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold hover:bg-forest-deep aria-[current=page]:bg-peach aria-[current=page]:text-forest-deep">
                                <Icon className="size-4" aria-hidden />
                                {label}
                            </Link>
                        );
                    })}
                </nav>
            </aside>
            <div className="min-w-0">
                <header className="flex items-center justify-end gap-3 border-b px-4 py-3 print:hidden">
                    <NotificationBell />
                    <span className="text-sm font-semibold">{session?.user.name ?? user.name}</span>
                    <UserMenu user={session?.user ?? user} />
                </header>
                <main className="space-y-6 p-4 lg:p-8">{children}</main>
            </div>
        </div>
    );
}