import * as React from "react";
import { cn } from "@/lib/utils";

const Card = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-[0_18px_45px_rgba(15,23,42,0.8)] backdrop-blur-sm transition-all hover:scale-[1.01]",
            className
        )}
        {...props}
    />
));
Card.displayName = "Card";

export { Card };
