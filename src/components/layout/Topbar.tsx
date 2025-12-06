"use client";

import { useAuth } from "@/context/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Topbar() {
    const { user } = useAuth();

    return (
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-800 bg-slate-950/80 px-6 backdrop-blur-md">
            <h1 className="text-lg font-semibold text-white">
                Dashboard
            </h1>
            <div className="flex items-center gap-4">
                <div className="text-sm text-slate-400">
                    {user?.displayName}
                </div>
                <Avatar>
                    <AvatarImage src={user?.photoURL || ""} alt={user?.displayName || "User"} />
                    <AvatarFallback>{user?.displayName?.charAt(0)}</AvatarFallback>
                </Avatar>
            </div>
        </header>
    );
}
