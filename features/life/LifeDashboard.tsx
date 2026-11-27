import { BentoCard } from "@/components/ui/BentoCard";
import {
  ListTodo,
  Calendar,
  BookOpen,
  Notebook,
  CalendarClock,
  AudioLines,
} from "lucide-react";

export function LifeDashboard() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      <BentoCard
        title="Today's Tasks"
        icon={<ListTodo size={20} />}
      >
        <p className="text-muted">No tasks yet.</p>
      </BentoCard>

      <BentoCard
        title="Calendar"
        icon={<Calendar size={20} />}
      >
        <p className="text-muted">Upcoming events</p>
      </BentoCard>

      <BentoCard
        title="한국어"
        icon={<BookOpen size={20} />}
      >
        <p className="text-muted">Daily Korean practice</p>
      </BentoCard>

      <BentoCard
        title="Quick Notes"
        icon={<Notebook size={20} />}
      >
        <p className="text-muted">
          Capture your thoughts quickly
        </p>
      </BentoCard>

      <BentoCard
        title="Countdowns"
        icon={<CalendarClock size={20} />}
      >
        <p className="text-muted">
          Something to look forward to
        </p>
      </BentoCard>

      <BentoCard
        title="Favorite Playlists on Spotify"
        icon={<AudioLines size={20} />}
      >
      <p className="text-muted">
       Some of my current faves
      </p>
      </BentoCard>
    </div>
  );
}