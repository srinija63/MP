import { Role } from "@prisma/client";
import { TaskCalendar } from "@/components/calendar/task-calendar";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function CalendarPage() {
  const user = await requireUser();
  const isAdmin = user.role === Role.ADMIN;

  const [tasks, editors] = await Promise.all([
    prisma.task.findMany({
      where: user.role === Role.USER ? { assignedToId: user.id } : {},
      select: { id: true, title: true, deadline: true, status: true },
      orderBy: { deadline: "asc" }
    }),
    isAdmin
      ? prisma.user.findMany({
          where: { role: Role.USER },
          select: { id: true, name: true, email: true },
          orderBy: { name: "asc" }
        })
      : Promise.resolve([])
  ]);

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Calendar</h1>
        <p className="mt-2 text-muted-foreground">
          {isAdmin
            ? "Click a day to create a task, or click an event to open task details."
            : "Monthly deadline view. Click any event to open task details."}
        </p>
      </div>
      <TaskCalendar
        tasks={tasks.map((task) => ({
          id: task.id,
          title: task.title,
          deadline: task.deadline.toISOString(),
          status: task.status
        }))}
        canCreate={isAdmin}
        editors={editors}
      />
    </div>
  );
}
