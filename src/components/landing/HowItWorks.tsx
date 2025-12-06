import { Card } from "@/components/ui/card";
import { ClipboardList, Users, BarChart3 } from "lucide-react";

const steps = [
    {
        title: "1. Post a campaign",
        description: "Share your app link, target audience, and the performance bonus you’re offering.",
        icon: ClipboardList,
    },
    {
        title: "2. Creators publish content",
        description: "Vetted creators make native short-form videos, post them on their own social channels, and engage with every comment to drive traction.",
        icon: Users,
    },
    {
        title: "3. Track results & pay for performance",
        description: "See which videos take off. You pay creators based on real performance, and scale the ones that convert.",
        icon: BarChart3,
    },
];

export function HowItWorks() {
    return (
        <section className="py-24 bg-slate-950/50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                        How it works
                    </h2>
                </div>
                <div className="grid gap-8 md:grid-cols-3">
                    {steps.map((step, index) => (
                        <Card key={index} className="relative flex flex-col items-center text-center p-8 border-slate-800/50 bg-slate-900/40">
                            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <step.icon className="h-8 w-8" />
                            </div>
                            <h3 className="mb-3 text-xl font-medium text-white">
                                {step.title}
                            </h3>
                            <p className="text-slate-400">
                                {step.description}
                            </p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
