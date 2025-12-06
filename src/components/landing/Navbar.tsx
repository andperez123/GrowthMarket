import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="text-xl font-bold text-white">
                    GrowthMarket
                </Link>
                <div className="hidden md:flex items-center gap-6">
                    <Link href="#how-it-works" className="text-sm text-slate-300 hover:text-white transition-colors">
                        How it works
                    </Link>
                    <Link href="#brands" className="text-sm text-slate-300 hover:text-white transition-colors">
                        For Brands
                    </Link>
                    <Link href="#creators" className="text-sm text-slate-300 hover:text-white transition-colors">
                        For Creators
                    </Link>
                </div>
                <div className="flex items-center gap-4">
                    <Link href="/login" className="text-sm font-medium text-slate-300 hover:text-white hidden sm:block">
                        Log in
                    </Link>
                    <Link href="/onboarding">
                        <Button size="sm">Get Started</Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
}
