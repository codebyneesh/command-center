"use client";

import { useState, useTransition } from "react";
import { updateQuickNote } from "./quick-note-action";
import { Edit2 } from "lucide-react";

type EditQuickNoteButtonProps = {
    quickNoteId: string;
    initialNote: string;
};

export function EditQuickNoteButton({ quickNoteId, initialNote }: EditQuickNoteButtonProps) {   
    const [isEditing, setIsEditing] = useState(false);
    const [note, setNote] = useState(initialNote);
    const [error, setError] = useState<string | null>(null);
    const [pending, startTransition] = useTransition();

    function handleEditClick() {
        setNote(initialNote); // Reset to initial note when starting to edit
        setError(null); // Clear any previous error when starting to edit
        setIsEditing(true);
    }

    function handleCancelClick() {
        setIsEditing(false);
        setNote(initialNote); // Reset to initial note on cancel
        setError(null); // Clear any previous error
    }

    function handleSaveClick() {
        startTransition(async () => {
            const errorMessage = await updateQuickNote(quickNoteId, note);
            if (errorMessage) {
                setError(errorMessage);
            } else {
                setIsEditing(false);
                setError(null); // Clear any previous error on successful save
            }
        });
    }

    return (
        <div>
            {isEditing ? (
                <div className="flex flex-col gap-2">
                    <textarea
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        className="rounded-lg border border-neutral-300 p-2 text-sm"
                    />
                    <div className="flex gap-2">
                        <button
                            onClick={handleSaveClick}
                            disabled={pending}
                            className="rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm text-neutral-900 hover:bg-neutral-50 disabled:opacity-60"
                        >
                            {pending ? "Saving..." : "Save"}
                        </button>
                        <button
                            onClick={handleCancelClick}
                            disabled={pending}
                            className="rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm text-neutral-900 hover:bg-neutral-50 disabled:opacity-60"
                        >
                            Cancel
                        </button>
                    </div>
                    {error && <p role="alert" className="mt-1 text-sm text-red-700">{error}</p>}
                </div>
            ) : (
                <button
                    onClick={handleEditClick}
                    disabled={pending}
                    aria-label="Edit Quick Note"
                    className="rounded-lg border border-neutral-300 px-2 py-1 text-sm hover:bg-neutral-50 disabled:opacity-60"
                >
                    <Edit2 size={16} />
                </button>
            )}
        </div>
    );
}