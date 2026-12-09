"use client";

import { useActionState } from "react";
import { addQuickNote } from "./quick-note-action";


export function AddQuickNoteForm() {

    const [error, formAction, pending] = useActionState(addQuickNote, null);

    return (
        <form action={formAction} className="mt-4 space-y-2">
            <label htmlFor="new-quick-note" className="sr-only">Quick Note</label>
            <div className="flex flex-wrap gap-2">
                <textarea
                    id="new-quick-note"
                    name="note"
                    placeholder="Add a quick note..."
                    rows={3}
                    required
                    disabled={pending}
                    className="min-w-0 flex-1 rounded-lg border border-neutral-300 px-3 py-2 text-sm" />

                <button
                    type="submit"
                    disabled={pending}
                    className="rounded-lg bg-[#819883] px-3 py-2 text-sm font-medium text-neutral-950 disabled:opacity-60"
                >
                    {pending ? "Adding..." : "Add Note"}
                </button>
            </div>

            {error && <p role="alert" className="text-small text-red-700">{error}</p>}
        </form>

    );
}