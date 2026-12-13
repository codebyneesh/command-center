import { LayoutGrid } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function DashboardHeader() {
    return (
        <header className="flex items-center justify-between py-5 border-b border-b-border">
            <div className="flex items-center gap-3">
                <div className="rounded-xl bg-accent/15 p-2.5">
                    <LayoutGrid size={22} className="text-accent" />
                </div>
                <span className="font-semibold tracking-tight">Command Center</span>
            </div>
            <span className="text-sm text-muted">Personal Workspace</span>

            <ThemeToggle />
        </header>
    );
}