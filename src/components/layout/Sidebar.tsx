"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, PlusCircle, FileVideo, Users, Settings, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export function Sidebar() {
    const pathname = usePathname();
    const { user, logout } = useAuth();
    const role = user?.role;

    const brandLinks = [
        { href: "/brand/campaigns", label: "Campaigns", icon: LayoutDashboard },
        { href: "/brand/campaigns/new", label: "Create Campaign", icon: PlusCircle },
    ];

    const creatorLinks = [
        { href: "/creator/campaigns", label: "Browse Campaigns", icon: LayoutDashboard },
        { href: "/creator/submissions", label: "My Submissions", icon: FileVideo },
    ];

    const adminLinks = [
        { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
        { href: "/admin/users", label: "Users", icon: Users },
    ];

    let links: { href: string; label: string; icon: any }[] = [];
    if (role === "brand") links = brandLinks;
    else if (role === "creator") links = creatorLinks;
    else if (role === "admin") links = adminLinks;

    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-slate-800 bg-slate-950">
            <div className="flex h-16 items-center px-6 border-b border-slate-800">
                <Link href="/" className="text-xl font-bold text-white">
                    UGC Platform
                </Link>
            </div>
            <div className="flex flex-col justify-between h-[calc(100vh-64px)] p-4">
                <nav className="space-y-1">
                    {links.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-slate-400 hover:bg-slate-900 hover:text-white"
                                )}
                            >
                                <Icon className="h-5 w-5" />
                                {link.label}
                            </Link>
                        );
                    })}
                </nav>
                <div className="border-t border-slate-800 pt-4">
                    <button
                        onClick={() => logout()}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 hover:bg-slate-900 hover:text-white transition-colors"
                    >
                        <LogOut className="h-5 w-5" />
                        Log out
                    </button>
                </div>
            </div>
        </aside>
    );
}
