"use client";

import { useState, Suspense } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter, useSearchParams } from "next/navigation";

function OnboardingContent() {
    const { signInWithGoogle } = useAuth();
    const router = useRouter();
    const searchParams = useSearchParams();
    const initialRole = searchParams.get("role") as "brand" | "creator" | null;
    const [role, setRole] = useState<"brand" | "creator" | null>(initialRole);

    const handleContinue = async () => {
        if (role) {
            await signInWithGoogle(role);
        }
    };

    return (
        <Card className="w-full max-w-md">
            <div className="text-center mb-8">
                <h1 className="text-2xl font-bold text-white">Welcome to GrowthMarket</h1>
                <p className="text-slate-400 mt-2">Choose your role to get started</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
                <button
                    onClick={() => setRole("brand")}
                    className={`p-6 rounded-xl border transition-all ${role === "brand"
                        ? "border-primary bg-primary/10 text-white"
                        : "border-slate-700 bg-slate-800/50 text-slate-400 hover:bg-slate-800"
                        }`}
                >
                    <div className="text-lg font-medium mb-2">Brand</div>
                    <div className="text-xs opacity-70">I want to hire creators</div>
                </button>
                <button
                    onClick={() => setRole("creator")}
                    className={`p-6 rounded-xl border transition-all ${role === "creator"
                        ? "border-secondary bg-secondary/10 text-white"
                        : "border-slate-700 bg-slate-800/50 text-slate-400 hover:bg-slate-800"
                        }`}
                >
                    <div className="text-lg font-medium mb-2">Creator</div>
                    <div className="text-xs opacity-70">I want to create content</div>
                </button>
            </div>

            <Button
                onClick={handleContinue}
                disabled={!role}
                className="w-full"
                size="lg"
            >
                Sign up with Google as {role ? role.charAt(0).toUpperCase() + role.slice(1) : "..."}
            </Button>
        </Card>
    );
}

export default function OnboardingPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
            <Suspense fallback={<div className="text-white">Loading...</div>}>
                <OnboardingContent />
            </Suspense>
        </div>
    );
}
