"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

type AllowedRole = "brand" | "creator" | "admin";

interface ProtectedRouteProps {
    children: React.ReactNode;
    allowedRoles: AllowedRole[];
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading) {
            if (!user) {
                router.push("/login"); // Or onboarding
            } else if (!allowedRoles.includes(user.role as AllowedRole)) {
                router.push("/"); // Unauthorized
            }
        }
    }, [user, loading, router, allowedRoles]);

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
            </div>
        );
    }

    if (!user || !allowedRoles.includes(user.role as AllowedRole)) {
        return null;
    }

    return <>{children}</>;
}
