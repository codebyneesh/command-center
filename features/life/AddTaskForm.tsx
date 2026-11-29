"use client";

import { useActionState } from "react";
import { addTask } from "./task-actions";

export function AddTaskForm() {

    const [error, formAction, pending] = useActionState(addTask, null);

    return (
        <form action={formAction} className="mt-4 space-y-2"> <label htmlFor="new-task-title" className="sr-only">Task title</label>

            <div className="flex flex-wrap gap-2">
                <input
                    id="new-task-title"
                    name="title"
                    placeholder="New task"
                    required
                    className="min-w-0 flex-1 rounded-lg border border-neutral-300 px-3 py-2 text-sm" />


                <button
                    type="submit"
                    disabled={pending}
                    className="rounded-lg bg-[#819883] px-3 py-2 text-sm font-medium text-neutral-950 disabled:opacity-60"
                >
                    {pending ? "Adding..." : "Add task"}
                </button>
            </div>

            {error && <p role="alert" className="text-small text-red-700">{error}</p>}
        </form>
    );
}

