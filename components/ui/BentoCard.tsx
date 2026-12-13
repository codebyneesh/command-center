import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BentoCardVariant = "default" | "sage" | "lavender" | "blue" | "amber" | "pink" | "green";

const variantStyles: Record<BentoCardVariant, string> = {
    default: "bg-background text-muted",
    sage: "bg-sage text-sage-foreground",
    lavender: "bg-lavender text-lavender-foreground",
    blue: "bg-blue text-blue-foreground",
    amber: "bg-amber text-amber-foreground",
    pink: "bg-pink text-pink-foreground",
    green: "bg-green text-green-foreground",
};

interface BentoCardProps {
    title?: string;
    icon?: ReactNode;
    children: ReactNode;
    className?: string;
    action?: ReactNode;
    variant?: BentoCardVariant;
}

export function BentoCard({
    title,
    icon,
    children,
    className,
    action,
    variant = "default"
}: BentoCardProps) {
    return (
        <section
            className={cn(
                "bg-card rounded-card border border-border",
                "flex flex-col gap-4 p-6",
                className
            )}
        >
            {(title || icon || action) && (
                <header className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                        {icon && (
                            <div
                                className={cn(
                                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                                    variantStyles[variant]
                                )}
                            >
                                {icon}
                            </div>
                        )}
                        {title && (
                                <h2 className="font-semibold text-foreground">{title}</h2>
                        )}
                    </div>
                    {action && <div>{action}</div>}
                </header>
            )}
            <div className="flex-1">{children}</div>
        </section>
    );
}   