import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "ghost";
    size?: "sm" | "md" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-full font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:pointer-events-none",
                    {
                        "bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20":
                            variant === "primary",
                        "border border-slate-700 text-slate-100 hover:bg-slate-800":
                            variant === "secondary",
                        "hover:bg-slate-800 text-slate-300 hover:text-white":
                            variant === "ghost",
                        "px-3 py-1.5 text-xs": size === "sm",
                        "px-5 py-2.5 text-sm": size === "md",
                        "px-6 py-3 text-base": size === "lg",
                    },
                    className
                )}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

export { Button };
