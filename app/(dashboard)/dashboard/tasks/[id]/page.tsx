import { Role } from "@prisma/client";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteTaskAction } from "@/actions/task-actions";
import { CommentForm } from "@/components/tasks/comment-form";
import { FileSubmitForm } from "@/components/tasks/file-submit-form";
import { ReviewForm } from "@/components/tasks/review-form";
import { TaskForm } from "@/components/tasks/task-form";
import { TaskStatusForm } from "@/components/tasks/task-status-form";
import { ReviewStatusBadge, TaskStatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";

export default async function TaskDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const task = await prisma.task.findUnique({
    where: { id },
    include: {
      assignedTo: { select: { id: true, name: true, email: true } },
      createdBy: { select: { name: true, email: true } },
      comments: { include: { user: { select: { name: true, role: true } } }, orderBy: { createdAt: "desc" } }
    }
  });

  if (!task) notFound();
  if (user.role === Role.USER && task.assignedToId !== user.id) notFound();

  const editors = user.role === Role.ADMIN
    ? await prisma.user.findMany({ where: { role: Role.USER }, select: { id: true, name: true, email: true }, orderBy: { name: "asc" } })
    : [];

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
              <div>
                <CardTitle>{task.title}</CardTitle>
                <CardDescription className="mt-2">Assigned to {task.assignedTo.name} · Created by {task.createdBy.name}</CardDescription>
              </div>
              <div className="flex gap-2">
                <TaskStatusBadge status={task.status} />
                <ReviewStatusBadge status={task.reviewStatus} />
              </div>
            </div>
          </CardHeader>
          <CardContent className="grid gap-5">
            <p className="leading-7 text-slate-700">{task.description}</p>
            <div className="grid gap-3 rounded-2xl bg-slate-50 p-4 text-sm md:grid-cols-3">
              <div><p className="text-muted-foreground">Deadline</p><p className="font-semibold">{formatDateTime(task.deadline)}</p></div>
              <div><p className="text-muted-foreground">Created</p><p className="font-semibold">{formatDateTime(task.createdAt)}</p></div>
              <div><p className="text-muted-foreground">Delivery</p>{task.fileUrl ? <Link className="font-semibold text-indigo-700 hover:underline" href={task.fileUrl} target="_blank">Open file</Link> : <p className="font-semibold">Not submitted</p>}</div>
            </div>
            <TaskStatusForm taskId={task.id} status={task.status} />
          </CardContent>
        </Card>

        {user.role === Role.ADMIN ? (
          <Card>
            <CardHeader>
              <CardTitle>Edit assignment</CardTitle>
              <CardDescription>Admins can update task scope, assignee, and deadline.</CardDescription>
            </CardHeader>
            <CardContent>
              <TaskForm users={editors} task={task} />
              <form action={deleteTaskAction} className="mt-4">
                <input type="hidden" name="taskId" value={task.id} />
                <Button variant="destructive" type="submit">Delete task</Button>
              </form>
            </CardContent>
          </Card>
        ) : null}
      </div>

      <aside className="grid content-start gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Submit work</CardTitle>
            <CardDescription>Upload to Cloudinary when configured, or paste a Google Drive delivery link.</CardDescription>
          </CardHeader>
          <CardContent>
            <FileSubmitForm taskId={task.id} />
          </CardContent>
        </Card>

        {user.role === Role.ADMIN || user.role === Role.CONTROLLER ? (
          <Card>
            <CardHeader>
              <CardTitle>Controller review</CardTitle>
              <CardDescription>Approve completed edits or request changes with feedback.</CardDescription>
            </CardHeader>
            <CardContent>
              <ReviewForm taskId={task.id} />
            </CardContent>
          </Card>
        ) : null}

        <Card>
          <CardHeader>
            <CardTitle>Comments</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <CommentForm taskId={task.id} />
            <div className="grid gap-3">
              {task.comments.map((comment) => (
                <div key={comment.id} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm">{comment.message}</p>
                  <p className="mt-2 text-xs font-semibold text-muted-foreground">{comment.user.name} · {comment.user.role.toLowerCase()} · {formatDateTime(comment.createdAt)}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
