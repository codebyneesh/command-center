"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database.types";

export async function addTask(_previousError: string | null, formData: FormData,): Promise<string | null> {
    const title = formData.get("title");

    if (typeof title !== "string" || !title.trim()) {
        return "Enter a task title.";

    }
    const supabase = await createClient();
    const { data, error: authError } = await supabase.auth.getClaims();
    const userId = data?.claims?.sub;

    if (authError || !userId) {
        redirect("/login");
    }
    const task: Database["public"]["Tables"]["tasks"]["Insert"] = { title: title.trim(), user_id: userId, category: "life" };

    const { error } = await supabase.from("tasks").insert(task);

    if (error) {
        console.error("Could not add task", error.code);
        return "Couldn't add the task. Try again.";

    }
    revalidatePath("/");
    return null;
}

export async function setTaskCompleted(
    taskId: string,
    completed: boolean,
): Promise<string | null> {

    if (typeof taskId !== "string" || !taskId || typeof completed !== "boolean") {
        return "Invalid task update. Please try again."
    }

    const supabase = await createClient();
    const { data, error: authError } = await supabase.auth.getClaims();
    const userId = data?.claims?.sub;

    if (authError || !userId) {
        redirect("/login");
    }
    const { data: updatedTask, error } = await supabase
        .from("tasks")
        .update({ completed })
        .eq("id", taskId)
        .eq("user_id", userId)
        .select("id")
        .maybeSingle();

    if (error || !updatedTask) {
        return "Couldn't update the tasks. Refresh and try again."

    }

    revalidatePath("/")
return null; 
}