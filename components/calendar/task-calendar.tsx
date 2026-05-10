"use client";

import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import FullCalendar from "@fullcalendar/react";
import { useRouter } from "next/navigation";

export type CalendarTask = {
  id: string;
  title: string;
  deadline: string;
  status: string;
};

export function TaskCalendar({ tasks }: { tasks: CalendarTask[] }) {
  const router = useRouter();

  return (
    <div className="rounded-2xl border bg-white p-4 shadow-soft">
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        height="auto"
        events={tasks.map((task) => ({
          id: task.id,
          title: task.title,
          date: task.deadline,
          backgroundColor: task.status === "COMPLETED" ? "#10b981" : task.status === "IN_PROGRESS" ? "#6366f1" : "#f59e0b",
          borderColor: "transparent"
        }))}
        eventClick={(info) => router.push("/dashboard/tasks/" + info.event.id)}
      />
    </div>
  );
}
