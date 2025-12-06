"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { signInWithCustomToken, signOut, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

type UserRole = "brand" | "creator" | "admin" | null;

interface User {
    uid: string;
    email: string | null;
    displayName: string | null;
    role: UserRole;
    photoURL?: string | null;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (role: UserRole) => Promise<void>;
    logout: () => Promise<void>;
    signInWithGoogle: (role: UserRole) => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: true,
    login: async () => { },
    logout: async () => { },
    signInWithGoogle: async () => { },
});

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(async (firebaseUser) => {
            if (firebaseUser) {
                // Fetch user data from Firestore
                const userDocRef = doc(db, "users", firebaseUser.uid);
                const userDoc = await getDoc(userDocRef);

                if (userDoc.exists()) {
                    const userData = userDoc.data();
                    setUser({
                        uid: firebaseUser.uid,
                        email: firebaseUser.email,
                        displayName: firebaseUser.displayName,
                        role: userData.role as UserRole,
                        photoURL: firebaseUser.photoURL,
                    });
                } else {
                    // User exists in Auth but not Firestore (should happen during sign up)
                    // We'll handle creation in signInWithGoogle, but if we're here, 
                    // it might be a returning user who somehow lost their doc or a fresh reload
                    // For now, we might just set basic info, but role will be null
                    setUser({
                        uid: firebaseUser.uid,
                        email: firebaseUser.email,
                        displayName: firebaseUser.displayName,
                        role: null, // Role needs to be set via onboarding if missing
                        photoURL: firebaseUser.photoURL,
                    });
                }
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const signInWithGoogle = async (role: UserRole) => {
        setLoading(true);
        try {
            const provider = new GoogleAuthProvider();
            const result = await signInWithPopup(auth, provider);
            const user = result.user;

            // Check if user doc exists
            const userDocRef = doc(db, "users", user.uid);
            const userDoc = await getDoc(userDocRef);

            if (!userDoc.exists()) {
                // Create new user doc
                await setDoc(userDocRef, {
                    uid: user.uid,
                    email: user.email,
                    displayName: user.displayName,
                    photoURL: user.photoURL,
                    role: role,
                    createdAt: serverTimestamp(),
                });
            }

            // Redirect based on role (using the passed role or fetched role)
            const finalRole = userDoc.exists() ? userDoc.data().role : role;

            if (finalRole === "brand") router.push("/brand/campaigns");
            else if (finalRole === "creator") router.push("/creator/campaigns");
            else if (finalRole === "admin") router.push("/admin");
            else router.push("/onboarding");

        } catch (error) {
            console.error("Error signing in with Google", error);
        } finally {
            setLoading(false);
        }
    };

    const login = async (role: UserRole) => {
        // Deprecated: Use signInWithGoogle for now, or keep as mock for dev if needed
        // For this request, we'll redirect to Google Sign In
        await signInWithGoogle(role);
    };

    const logout = async () => {
        await signOut(auth);
        setUser(null);
        localStorage.removeItem("mock_user");
        router.push("/");
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, signInWithGoogle }}>
            {children}
        </AuthContext.Provider>
    );
}
