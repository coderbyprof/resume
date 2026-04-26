"use client";

import { useEffect, useState } from "react";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import type { SectionId } from "@/types/resume";
import { useResumeStore } from "@/features/resume/store/resume-store";
import { cn } from "@/lib/utils";

const LABELS: Record<SectionId, string> = {
  summary: "Summary",
  experience: "Experience",
  education: "Education",
  projects: "Projects",
  languages: "Languages",
  awards: "Awards & honors",
  skills: "Skills",
};

const rowClassName =
  "flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-2 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950";

/** SSR + first client paint: same markup without dnd-kit (avoids aria-describedby id counter mismatch). */
function StaticSectionRow({ id }: { id: SectionId }) {
  return (
    <div className={rowClassName}>
      <span
        className="rounded p-1 text-zinc-400 opacity-60 dark:text-zinc-500"
        aria-hidden
      >
        <GripVertical className="h-4 w-4" />
      </span>
      <span className="font-medium text-zinc-800 dark:text-zinc-100">
        {LABELS[id]}
      </span>
    </div>
  );
}

function SortableRow({ id }: { id: SectionId }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        rowClassName,
        isDragging && "opacity-70 shadow-md"
      )}
    >
      <button
        type="button"
        className="cursor-grab rounded p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        aria-label={`Reorder ${LABELS[id]}`}
        {...attributes}
        {...listeners}
      >
        <GripVertical className="h-4 w-4" />
      </button>
      <span className="font-medium text-zinc-800 dark:text-zinc-100">
        {LABELS[id]}
      </span>
    </div>
  );
}

export function SectionSortableList() {
  const [dndReady, setDndReady] = useState(false);
  const sectionOrder = useResumeStore((s) => s.sectionOrder);
  const setSectionOrder = useResumeStore((s) => s.setSectionOrder);

  useEffect(() => {
    setDndReady(true);
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  );

  const onDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const oldIndex = sectionOrder.indexOf(active.id as SectionId);
    const newIndex = sectionOrder.indexOf(over.id as SectionId);
    if (oldIndex < 0 || newIndex < 0) return;
    setSectionOrder(arrayMove(sectionOrder, oldIndex, newIndex));
  };

  if (!dndReady) {
    return (
      <div className="space-y-2">
        {sectionOrder.map((id) => (
          <StaticSectionRow key={id} id={id} />
        ))}
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={onDragEnd}
    >
      <SortableContext items={sectionOrder} strategy={verticalListSortingStrategy}>
        <div className="space-y-2">
          {sectionOrder.map((id) => (
            <SortableRow key={id} id={id} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
