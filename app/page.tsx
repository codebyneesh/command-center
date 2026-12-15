import { Suspense } from "react";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { LifeDashboard } from "@/features/life/LifeDashboard";
import { WorkDashboard } from "@/features/work/WorkDashboard";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";


async function signOut() {
  "use server";

  const supabase = await createClient();
  const { error } = await supabase.auth.signOut({ scope: "local" });

  if (error) {
    throw new Error("Failed to sign out. Please try again.");
  }
  redirect("/login");
}

async function ProtectedDashboard() {
  await connection();

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims?.sub) {
    redirect("/login");
  }

  const { data: tasks, error: tasksError } = await supabase.from("tasks").select("id, title, completed");
  const { data: notes, error: notesError } = await supabase.from("quick_notes").select("id, note, created_at, updated_at").eq("category", "life").order("created_at", { ascending: false });


  if (tasksError) { console.error("Error fetching tasks:", tasksError.code); }
  if (notesError) { console.error("Error fetching notes:", notesError.code); }

  return (
    <DashboardShell
      life={
        <LifeDashboard
          tasks={tasksError ? null : (tasks ?? [])}
          notes={notesError ? null : (notes ?? [])}
        />
      }
      work={<WorkDashboard />}
      signOutAction={signOut}
    />
  );
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <ProtectedDashboard />
    </Suspense>
  );

}
