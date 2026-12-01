"use client"; 

import { useActionState } from "react";
import { setTaskCompleted } from "./task-actions";

type TaskCompletionButtonProps = {
    taskId: string;
    title: string; 
    completed: boolean; 
}; 

export function TaskCompletionButtion({
    taskId, 
    title, 
    completed, 
}: TaskCompletionButtonProps) {

const [error, formAction, pending] = useActionState(
    () => setTaskCompleted(taskId, !completed), null,

);

const label = completed ? "Repeon" : "Complete";

return (
    <form action={formAction} className="shrink=0">
        <button
            type="submit"
            disabled={pending}
            aria-label={`${label}: ${title}`}
            className="rounded-lg border border-neutral-300 px-2 py-1 text-sm disabled:opacity-60"
        >
            {pending ? "Saving..." : label}

        </button>
        {error && <p role="alert" className="mt-1 text-sm text-red-700">{error}</p>}

    </form>
); 
}