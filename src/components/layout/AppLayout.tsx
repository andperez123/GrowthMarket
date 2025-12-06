"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";

export function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-background text-white">
            <Sidebar />
            <div className="pl-64">
                <Topbar />
                <main className="p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
