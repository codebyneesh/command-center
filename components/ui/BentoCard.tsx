import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BentoCardProps {
    title?: string;
    icon?: ReactNode;
    children: ReactNode;
    className?: string;
    action?: ReactNode;
}

export function BentoCard({
    title,
    icon,
    children,
    className,
    action,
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
                        {icon} 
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