"use client";

import { AppLayout } from "@/components/layout/AppLayout";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Filter } from "lucide-react";

export default function CreatorCampaignsPage() {
    return (
        <ProtectedRoute allowedRoles={["creator"]}>
            <AppLayout>
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Browse Campaigns</h1>
                        <p className="text-slate-400">Find apps and games that match your niche</p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="secondary" size="sm">
                            <Filter className="mr-2 h-4 w-4" />
                            Filter
                        </Button>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="h-9 w-64 rounded-full border border-slate-700 bg-slate-900/50 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {/* Placeholder Campaign Card */}
                    {[1, 2, 3].map((i) => (
                        <Card key={i} className="flex flex-col p-0 overflow-hidden">
                            <div className="h-40 bg-slate-800 relative">
                                <div className="absolute top-4 right-4">
                                    <Badge variant="success">Open</Badge>
                                </div>
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <div className="mb-4">
                                    <h3 className="text-lg font-medium text-white mb-1">AI Note Taker</h3>
                                    <p className="text-sm text-slate-400 line-clamp-2">
                                        Looking for productivity creators to showcase our new voice-to-text feature.
                                    </p>
                                </div>
                                <div className="mt-auto flex items-center justify-between">
                                    <div className="text-lg font-bold text-white">$100 <span className="text-xs font-normal text-slate-500">/ video</span></div>
                                    <Button size="sm">View Details</Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </AppLayout>
        </ProtectedRoute>
    );
}
