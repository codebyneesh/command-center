import { LayoutGrid } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { SignOutButton } from "../ui/SignOutButton";

interface DashboardHeaderProps {
    signOutAction: () => Promise<void>;
}

export function DashboardHeader({
    signOutAction,
}: DashboardHeaderProps) {

    return (
        <header className="flex lg:hidden items-center
        justify-between gap-3 py-4 border-b border-border">
            <div className="flex items-center gap-3">
                <div className="rounded-xl bg-accent/15 p-2.5">
                    <LayoutGrid size={22} className="text-accent" />
                </div>
                <span className="font-semibold tracking-tight">Command Center</span>
            </div>
            <span className="hidden sm:block text-sm text-muted">Personal Workspace</span>
            <div className="flex flex-wrap items-center gap-2">
                <ThemeToggle />
                <SignOutButton signOutAction={signOutAction} />

            </div>
        </header>
    );
}