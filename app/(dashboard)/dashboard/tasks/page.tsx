import { Role } from "@prisma/client";
import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { TaskTable } from "@/components/task-table";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function TasksPage() {
  const user = await requireUser();
  const tasks = await prisma.task.findMany({
    where: user.role === Role.USER ? { assignedToId: user.id } : {},
    include: { assignedTo: { select: { name: true, email: true } } },
    orderBy: { deadline: "asc" }
  });

  return (
    <div className="grid gap-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Tasks</h1>
          <p className="mt-2 text-muted-foreground">Assignment, progress, review, and delivery tracking.</p>
        </div>
        {user.role === Role.ADMIN ? <Button asChild><Link href="/dashboard/tasks/new">Create task</Link></Button> : null}
      </div>
      {tasks.length > 0 ? <TaskTable tasks={tasks} /> : <EmptyState title="No tasks found" description="Tasks assigned to you or your team will appear here." />}
    </div>
  );
}
