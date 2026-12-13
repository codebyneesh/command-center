"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";


const themeOptions = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor }
] as const;

const subscribe = () => () => { };

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();

    const currentTheme = useSyncExternalStore(subscribe, () => true, () => false);

    if (!currentTheme) {
        return null;

    }


    return (

        <div className="flex items-center gap-1 rounded-xl border border-border bg-card p-1">
            {themeOptions.map(({ value, label, icon: Icon }) => (
                <button
                    key={value}
                    type="button"
                    onClick={() => setTheme(value)}
                    aria-label={`${label} mode`}
                    aria-pressed={theme === value}
                    title={`${label} mode`}
                    className={`rounded-lg p-2 transition-colors ${theme === value ? "bg-sage text-sage-foreground" :
                        "text-muted hover:bg-background"
                        }`}
                >
                    <Icon size={18} />
                </button>
            ))}
        </div>

    );
}
