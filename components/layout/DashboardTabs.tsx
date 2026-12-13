"use client";

import { cn } from "@/lib/utils";
import { House, BriefcaseBusiness } from "lucide-react";

export type DashboardTab = "life" | "work";

interface DashboardTabsProps {
  activeTab: DashboardTab;
  onTabChange: (tab: DashboardTab) => void;
}

export function DashboardTabs({ activeTab, onTabChange }: DashboardTabsProps) {
    const tabs = [
        { id: "life", label: "Life", icon: House },
        { id: "work", label: "Work", icon: BriefcaseBusiness },
    ] as const;
    return (
        <nav className="inline-flex items-center gap-1 rounded-full
        border border-border bg-card p-1">
            {tabs.map(({ id, label, icon: Icon }) => (
                <button
                    key={id}
                    type="button"
                    aria-pressed={activeTab === id}
                    onClick={() => onTabChange(id)}
                    className={cn(
                        "flex items-center gap-2 rounded-full px-5 py-2",
                        "text-sm font-medium transition-all",
                        activeTab === id
                            ? "bg-sage text-sage-foreground"
                            : "text-muted hover:text-foreground hover:bg-background"
                    )}
                >
                    <Icon size={16} />
                    {label}
                </button>
            ))}
        </nav>
    );
}