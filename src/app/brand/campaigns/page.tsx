"use client";

import { AppLayout } from "@/components/layout/AppLayout";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Plus } from "lucide-react";

export default function BrandCampaignsPage() {
    return (
        <ProtectedRoute allowedRoles={["brand"]}>
            <AppLayout>
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-white">My Campaigns</h1>
                        <p className="text-slate-400">Manage your active campaigns and applications</p>
                    </div>
                    <Link href="/brand/campaigns/new">
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Create Campaign
                        </Button>
                    </Link>
                </div>

                <div className="grid gap-6">
                    {/* Placeholder Campaign Card */}
                    <Card className="flex items-center justify-between p-6">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <h3 className="text-lg font-medium text-white">Productivity App Launch</h3>
                                <Badge variant="success">Open</Badge>
                            </div>
                            <div className="text-sm text-slate-400">
                                Created on Dec 1, 2025 • $50 per video
                            </div>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-white">12</div>
                                <div className="text-xs text-slate-500 uppercase tracking-wide">Applicants</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-white">4</div>
                                <div className="text-xs text-slate-500 uppercase tracking-wide">Submissions</div>
                            </div>
                            <Button variant="secondary" size="sm">
                                Manage
                            </Button>
                        </div>
                    </Card>
                </div>
            </AppLayout>
        </ProtectedRoute>
    );
}
