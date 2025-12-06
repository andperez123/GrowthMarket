import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function Hero() {
    return (
        <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
            <div className="container mx-auto px-4 text-center">
                <h1 className="mx-auto max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                    Where apps test content that{" "}
                    <span className="text-primary">actually converts.</span>
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400 sm:text-xl">
                    Run fast campaigns with vetted creators, see what performs, scale what works.
                </p>
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Link href="/onboarding?role=brand">
                        <Button size="lg" className="w-full sm:w-auto">
                            Join as a brand &rarr;
                        </Button>
                    </Link>
                    <Link href="/onboarding?role=creator">
                        <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                            Join as a creator &rarr;
                        </Button>
                    </Link>
                </div>

                {/* Visual Mockup Placeholder Removed */}
            </div>

            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
            <div className="absolute bottom-0 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-secondary/10 blur-[100px]" />
        </section>
    );
}
