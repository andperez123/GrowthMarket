import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

const brandFeatures = [
    "Launch test campaigns in minutes.",
    "Creators produce content instantly—no onboarding friction.",
    "Only pay for approved deliverables.",
    "Perfect for AI tools, mobile apps, SaaS, Chrome extensions, and games.",
];

const creatorFeatures = [
    "Get matched with apps in your niche.",
    "Create short videos (screen-record + face-cam).",
    "Track submissions and payouts in one dashboard.",
    "Work directly with founders building the next big tools.",
];

export function Features() {
    return (
        <section className="py-24">
            <div className="container mx-auto px-4">
                {/* For Brands */}
                <div className="mb-24 grid gap-12 lg:grid-cols-2 lg:items-center">
                    <div>
                        <h2 className="mb-6 text-3xl font-semibold text-white sm:text-4xl">
                            For Brands
                        </h2>
                        <ul className="mb-8 space-y-4">
                            {brandFeatures.map((feature, index) => (
                                <li key={index} className="flex items-start gap-3 text-slate-300">
                                    <CheckCircle2 className="mt-1 h-5 w-5 text-primary shrink-0" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                        <Link href="/onboarding?role=brand">
                            <Button size="lg">Book a quick onboarding call &rarr;</Button>
                        </Link>
                    </div>
                    {/* Image removed */}
                    <div className="hidden lg:block"></div>
                </div>

                {/* For Creators */}
                <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                    {/* Image removed */}
                    <div className="hidden lg:block"></div>
                    <div>
                        <h2 className="mb-6 text-3xl font-semibold text-white sm:text-4xl">
                            For Creators
                        </h2>
                        <ul className="mb-8 space-y-4">
                            {creatorFeatures.map((feature, index) => (
                                <li key={index} className="flex items-start gap-3 text-slate-300">
                                    <CheckCircle2 className="mt-1 h-5 w-5 text-secondary shrink-0" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                        <Link href="/onboarding?role=creator">
                            <Button variant="secondary" size="lg">
                                Apply as a creator &rarr;
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
