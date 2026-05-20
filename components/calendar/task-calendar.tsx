"use client";

import { useState } from "react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import type { DateClickArg } from "@fullcalendar/interaction";
import FullCalendar from "@fullcalendar/react";
import { useRouter } from "next/navigation";
import { TaskForm } from "@/components/tasks/task-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";

export type CalendarTask = {
  id: string;
  title: string;
  deadline: string;
  status: string;
};

export type CalendarEditor = {
  id: string;
  name: string;
  email: string;
};

function deadlineFromDate(dateStr: string) {
  return dateStr + "T17:00";
}

export function TaskCalendar({
  tasks,
  canCreate = false,
  editors = []
}: {
  tasks: CalendarTask[];
  canCreate?: boolean;
  editors?: CalendarEditor[];
}) {
  const router = useRouter();
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedDeadline, setSelectedDeadline] = useState("");

  function handleDateClick(info: DateClickArg) {
    if (!canCreate) return;
    setSelectedDeadline(deadlineFromDate(info.dateStr));
    setCreateOpen(true);
  }

  return (
    <>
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
          dateClick={canCreate ? handleDateClick : undefined}
          eventClick={(info) => router.push("/dashboard/tasks/" + info.event.id)}
        />
      </div>

      {canCreate ? (
        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create task</DialogTitle>
              <DialogDescription>
                Assign work for the selected day. Deadline is preset to 5:00 PM; you can change it below.
              </DialogDescription>
            </DialogHeader>
            {editors.length > 0 ? (
              <TaskForm users={editors} defaultDeadline={selectedDeadline} />
            ) : (
              <p className="text-sm text-muted-foreground">
                Add at least one editor under Dashboard → Users before creating tasks from the calendar.
              </p>
            )}
          </DialogContent>
        </Dialog>
      ) : null}
    </>
  );
}
