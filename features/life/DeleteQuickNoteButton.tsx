"use client";

import { startTransition, useState, useTransition } from "react";
import { deleteQuickNote } from "./quick-note-action";
import { Trash2 } from "lucide-react";


type DeleteQuickNoteButtonProps = {
    quickNoteId: string;
};

export function DeleteQuickNoteButton({ quickNoteId }: DeleteQuickNoteButtonProps) {
    const [error, setError] = useState<string | null>(null);
    const [pending, startTransition] = useTransition();
}

function handleDelete() {
    startTransition(async () => {
        const errorMessage = await deleteQuickNote(quickNoteId);
        setError(errorMessage);
    });
}

return (
    <div>
        <button
            onClick={handleDelete}
            disabled={pending}
            aria-label="Delete Quick Note"
            className="rounded-lg border border-neutral-300 px-2 py-1 text-sm disabled:opacity-60"
        >
            {pending ? "Deleting..." : <Trash2 size={16} />}
        </button>
        {error && <p role="alert" className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
);
}  