import { Suspense } from "react";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { LifeDashboard } from "@/features/life/LifeDashboard";
import { WorkDashboard } from "@/features/work/WorkDashboard";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";


async function ProtectedDashboard() {
  await connection();

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims?.sub) {
    redirect("/login");

  }

  return (
    <DashboardShell
      life={<LifeDashboard />}
      work={<WorkDashboard />}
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
