import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: "default" | "success" | "warning" | "neutral";
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
    ({ className, variant = "default", ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border",
                    {
                        "bg-primary/15 text-primary border-primary/30": variant === "default",
                        "bg-emerald-500/15 text-emerald-300 border-emerald-500/30":
                            variant === "success",
                        "bg-amber-500/15 text-amber-300 border-amber-500/30":
                            variant === "warning",
                        "bg-slate-700 text-slate-300 border-slate-600":
                            variant === "neutral",
                    },
                    className
                )}
                {...props}
            />
        );
    }
);
Badge.displayName = "Badge";

export { Badge };
