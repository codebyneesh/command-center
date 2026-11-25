import { BentoCard } from "@/components/ui/BentoCard";
import { BriefcaseBusiness } from "lucide-react";

export function WorkDashboard() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      <BentoCard
        title="Job Applications"
        icon={<BriefcaseBusiness size={20} />}
      >
        <p className="text-muted">
          Notion integration coming soon.
        </p>
      </BentoCard>
    </div>
  );
}