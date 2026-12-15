import {
    Layers,
    LayoutGrid,
    ListTodo,
    Notebook,
    Calendar,
    GraduationCap,
    Settings
} from "lucide-react";

import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { SignOutButton } from "../ui/SignOutButton";

const navItems = [
    { label: "Dashboard", icon: LayoutGrid },
    { label: "Tasks", icon: ListTodo },
    { label: "Notes", icon: Notebook },
    { label: "Calendar", icon: Calendar },
    { label: "Study", icon: GraduationCap },
    { label: "Settings", icon: Settings }
];

interface DashboardSidebarProps {
    signOutAction: () => Promise<void>;
}

export function DashboardSidebar({
    signOutAction,
}: DashboardSidebarProps) {

    return (

        <aside className="hidden lg:flex sticky top-4
        h-[calc(100dvh-2rem)] w-64 shrink-0 flex-col
        rounded-card border border-border bg-card p-4
        overflow-y-auto">

            <div className="flex items-center gap-3 px-2 py-4" >
                <Layers
                    size={32}
                    className="shrink-0 text-accent"
                />

                <span className="text-xl font-bold leading-tight">
                    Command Center
                </span>
            </div>

            <div className="my-4 border-t border-border" />


            <nav aria-label="Main navigation" className="flex flex-col gap-2">
                {navItems.map(({ label, icon: Icon }) => (
                    <button
                        key={label}
                        type="button"
                        disabled={label !== "Dashboard"}
                        className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-left 
                            ${label === "Dashboard"
                                ? "bg-sage text-sage-foreground"
                                : "text-muted"
                            }`
                        }
                    >
                        <Icon size={20} />
                        {label}
                    </button>
                ))}

            </nav>


            <div className="mt-auto border-t border-border pt-4">
                <p className="mb-3 text-xs text-muted">
                    Appearance
                </p>
                <ThemeToggle />
                <div className="mt-4 border-t border-border pt-2">
                    <SignOutButton signOutAction={signOutAction}/>
                </div>
            </div>

        </aside>
    )
}