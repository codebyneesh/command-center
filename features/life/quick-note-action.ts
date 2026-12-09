"use server";
import { Database } from "@/types/database.types";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";


export async function addQuickNote(
    prevState: string | null,
    formData: FormData,
): Promise<string | null> {
    const note = formData.get("note");

    if (typeof note !== "string" || !note.trim()) {
        return "Enter a quick note.";
    }

    const supabase = await createClient();
    const { data, error: authError } = await supabase.auth.getClaims();
    const userId = data?.claims?.sub;

    if (authError || !userId) {
        redirect("/login");
    }

    const quickNote: Database["public"]["Tables"]["quick_notes"]["Insert"] = {
        note: note.trim(),
        user_id: userId,
        category: "life"
    };
    const { data: insertedQuickNote, error } = await supabase.from("quick_notes").insert(quickNote).select("id").maybeSingle();

    if (error || !insertedQuickNote) {
        console.error("Could not add quick note", error);
        return "Unable to save quick note. Please try again.";
    }
    revalidatePath("/");
    return null;

}

export async function updateQuickNote(
    quickNoteId: string,
    updatedNote: string,
): Promise<string | null> {
    if (typeof quickNoteId !== "string" || !quickNoteId || typeof updatedNote !== "string" || !updatedNote.trim()) {
        return "Invalid quick note update. Please try again.";
    }

    const supabase = await createClient();
    const { data, error: authError } = await supabase.auth.getClaims();
    const userId = data?.claims?.sub;

    if (authError || !userId) {
        redirect("/login");
    }

    const { data: updatedQuickNote, error } = await supabase
        .from("quick_notes")
        .update({
            note: updatedNote.trim(),
            updated_at: new Date().toISOString()
        })
        .eq("id", quickNoteId)
        .eq("user_id", userId)
        .select("id")
        .maybeSingle();

    if (error || !updatedQuickNote) {
        console.error("Could not update quick note", error);
        return "Unable to update quick note. Please try again.";
    }

    revalidatePath("/");
    return null;
}

export async function deleteQuickNote(
    quickNoteId: string,
): Promise<string | null> {
    if (typeof quickNoteId !== "string" || !quickNoteId) {
        return "Invalid quick note deletion. Please try again.";
    }

    const supabase = await createClient();
    const { data, error: authError } = await supabase.auth.getClaims();
    const userId = data?.claims?.sub;

    if (authError || !userId) {
        redirect("/login");
    }

    const { data: deletedQuickNote, error } = await supabase
        .from("quick_notes")
        .delete()
        .eq("id", quickNoteId)
        .eq("user_id", userId)
        .select("id")
        .maybeSingle();

    if (error || !deletedQuickNote) {
        console.error("Could not delete quick note", error);
        return "Unable to delete quick note. Please try again.";
    }

    revalidatePath("/");
    return null;
}

