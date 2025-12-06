"use client";

import { AppLayout } from "@/components/layout/AppLayout";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Card } from "@/components/ui/card";
import { Users, FileVideo, DollarSign, Activity } from "lucide-react";

export default function AdminDashboardPage() {
    return (
        <ProtectedRoute allowedRoles={["admin"]}>
            <AppLayout>
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
                    <p className="text-slate-400">Platform overview and management</p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
                    {[
                        { label: "Total Users", value: "1,234", icon: Users, change: "+12%" },
                        { label: "Active Campaigns", value: "56", icon: Activity, change: "+5%" },
                        { label: "Submissions", value: "892", icon: FileVideo, change: "+24%" },
                        { label: "Payouts Processed", value: "$45,230", icon: DollarSign, change: "+18%" },
                    ].map((stat, i) => (
                        <Card key={i} className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                    <stat.icon className="h-5 w-5" />
                                </div>
                                <span className="text-xs font-medium text-emerald-400">{stat.change}</span>
                            </div>
                            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                            <div className="text-xs text-slate-400">{stat.label}</div>
                        </Card>
                    ))}
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <Card className="p-6">
                        <h3 className="text-lg font-medium text-white mb-4">Recent Signups</h3>
                        <div className="space-y-4">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-slate-800" />
                                        <div>
                                            <div className="text-sm font-medium text-white">User {i}</div>
                                            <div className="text-xs text-slate-500">user{i}@example.com</div>
                                        </div>
                                    </div>
                                    <div className="text-xs text-slate-400">2 mins ago</div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card className="p-6">
                        <h3 className="text-lg font-medium text-white mb-4">Recent Activity</h3>
                        <div className="space-y-4">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="flex items-center gap-3 py-2 border-b border-slate-800 last:border-0">
                                    <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                                    <div>
                                        <div className="text-sm text-slate-300">New submission for <span className="text-white">Campaign X</span></div>
                                        <div className="text-xs text-slate-500">10 mins ago</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </AppLayout>
        </ProtectedRoute>
    );
}
