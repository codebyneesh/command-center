import { LogOut } from "lucide-react";

interface SignOutButtonProps {
    signOutAction: () => Promise<void>;
}

export function SignOutButton({
    signOutAction,

}: SignOutButtonProps) {
    return (
        <form action={signOutAction}>
            <button
                type="submit"
                className="flex w-full items-center gap-3 rounded-xl
            px-3 py-3 text-sm font-medium text-muted hover:bg-background
            hover:text-foreground transition-colors"
            >
                <LogOut size={20} />
                Sign Out
            </button>
        </form>
    );
}


