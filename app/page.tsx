import { DashboardShell } from "@/components/layout/DashboardShell";
import { LifeDashboard } from "@/features/life/LifeDashboard";
import { WorkDashboard } from "@/features/work/WorkDashboard";

export default function Home() {
  return (
    <DashboardShell
      life={<LifeDashboard />}
      work={<WorkDashboard />}
    />
  );
}