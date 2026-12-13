import { BentoCard } from "@/components/ui/BentoCard";
import type { Database } from "@/types/database.types"
import {
  ListTodo,
  Calendar,
  BookOpen,
  Notebook,
  CalendarClock,
  AudioLines,
} from "lucide-react";
import { AddTaskForm } from "./AddTaskForm";
import { TaskCompletionButton } from "./TaskCompletionButton";

import { AddQuickNoteForm } from "./AddQuickNoteForm";
import { DeleteQuickNoteButton } from "./DeleteQuickNoteButton";
import { EditQuickNoteButton } from "./EditQuickNoteButton";


type LifeDashboardProps = {
  tasks: Pick<Database["public"]["Tables"]["tasks"]["Row"], "id" | "title" | "completed">[] | null;
  notes: Pick<Database["public"]["Tables"]["quick_notes"]["Row"], "id" | "note" | "created_at" | "updated_at">[] | null;
};

export function LifeDashboard({ tasks, notes }: LifeDashboardProps) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

      <BentoCard title="Tasks" icon={<ListTodo size={20} />} variant="sage">
        {tasks === null ? (<p className="text-muted"> Couldn't load tasks. Try refreshing.</p>
        ) : tasks.length === 0 ? (
          <p className="text-muted">No tasks yet.</p>
        ) : (
          <ul className="space-y-2">
            {tasks.map((task) => (
              <li key={task.id} className="flex items-center gap-3">
                <span className={task.completed ? "text-muted line-through" : undefined}>
                  {task.title} </span>
                {task.completed && <span className="sr-only">Completed</span>}
                <TaskCompletionButton
                  taskId={task.id}
                  title={task.title}
                  completed={task.completed}
                />

              </li>
            ))}
          </ul>
        )}
        <AddTaskForm ></AddTaskForm>
      </BentoCard>

      <BentoCard title="Quick Notes" icon={<Notebook size={20} />} variant="lavender">
        {notes === null ? (<p className="text-muted"> Couldn't load notes. Try refreshing.</p>
        ) : notes.length === 0 ? (
          <p className="text-muted">No quick notes yet.</p>
        ) : (
          <ul className="space-y-2">
            {notes.map((note) => (
              <li key={note.id} className="flex items-center gap-3">
                <span className="whitespace-pre-wrap break-words min-w-0">{note.note}</span>
                <DeleteQuickNoteButton quickNoteId={note.id} />
                <EditQuickNoteButton quickNoteId={note.id} initialNote={note.note} />
              </li>
            ))}
          </ul>
        )}
          
        <AddQuickNoteForm></AddQuickNoteForm>

      </BentoCard>

      <BentoCard
        title="Calendar"
        icon={<Calendar size={20} />}
        variant="amber"
      >
        <p className="text-muted">Upcoming events</p>
      </BentoCard>

      <BentoCard
        title="한국어"
        icon={<BookOpen size={20} />}
        variant="blue"
      >
        <p className="text-muted">Daily Korean practice</p>
      </BentoCard>



      <BentoCard
        title="Countdowns"
        icon={<CalendarClock size={20} />}
        variant="pink"
      >
        <p className="text-muted">
          Something to look forward to
        </p>
      </BentoCard>

      <BentoCard
        title="Favorite Playlists on Spotify"
        icon={<AudioLines size={20} />}
        variant="green"
      >
        <p className="text-muted">
          Some of my current faves
        </p>
      </BentoCard>
    </div>
  );
}