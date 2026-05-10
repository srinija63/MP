import { Role, TaskStatus, ReviewStatus } from "@prisma/client";
import { AlertTriangle, CheckCircle2, Clock3, Users } from "lucide-react";
import Link from "next/link";
import { StatCard } from "@/components/stat-card";
import { TaskTable } from "@/components/task-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/empty-state";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const user = await requireUser();
  const taskWhere = user.role === Role.USER ? { assignedToId: user.id } : {};

  const [totalTasks, completedTasks, delayedTasks, pendingReviews, users, recentTasks] = await Promise.all([
    prisma.task.count({ where: taskWhere }),
    prisma.task.count({ where: { ...taskWhere, status: TaskStatus.COMPLETED } }),
    prisma.task.count({ where: { ...taskWhere, deadline: { lt: new Date() }, status: { not: TaskStatus.COMPLETED } } }),
    prisma.task.count({ where: { ...taskWhere, reviewStatus: ReviewStatus.PENDING_REVIEW } }),
    prisma.user.count(),
    prisma.task.findMany({
      where: taskWhere,
      include: { assignedTo: { select: { name: true, email: true } } },
      orderBy: { createdAt: "desc" },
      take: 6
    })
  ]);

  return (
    <div className="grid gap-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">{user.role.toLowerCase()} workspace</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight">Operations dashboard</h1>
          <p className="mt-2 text-muted-foreground">Track assignments, deadlines, submissions, and review flow from one clean workspace.</p>
        </div>
        {user.role === Role.ADMIN ? (
          <Button asChild>
            <Link href="/dashboard/tasks/new">Create task</Link>
          </Button>
        ) : null}
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total tasks" value={totalTasks} detail="Visible to your role" icon={Clock3} />
        <StatCard title="Completed" value={completedTasks} detail="Submitted or approved work" icon={CheckCircle2} />
        <StatCard title="Delayed" value={delayedTasks} detail="Past deadline and incomplete" icon={AlertTriangle} />
        <StatCard title={user.role === Role.ADMIN ? "Team members" : "Pending reviews"} value={user.role === Role.ADMIN ? users : pendingReviews} detail={user.role === Role.ADMIN ? "Active internal users" : "Awaiting controller review"} icon={Users} />
      </section>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Recent work</CardTitle>
          <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/tasks">View all</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {recentTasks.length > 0 ? (
            <TaskTable tasks={recentTasks} />
          ) : (
            <EmptyState title="No tasks yet" description="Create the first assignment to begin tracking agency work." />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
