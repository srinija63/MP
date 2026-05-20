"use server";

import { ReviewStatus, Role, TaskStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { commentSchema, fileSubmissionSchema, reviewSchema, taskSchema, taskStatusSchema } from "@/lib/validators";

async function requireTaskAccess(taskId: string) {
  const user = await requireUser();
  const task = await prisma.task.findUnique({ where: { id: taskId } });
  if (!task) throw new Error("Task not found.");

  const allowed =
    user.role === Role.ADMIN ||
    user.role === Role.CONTROLLER ||
    task.assignedToId === user.id;

  if (!allowed) throw new Error("You do not have access to this task.");
  return { user, task };
}

export async function createTaskAction(formData: FormData) {
  const user = await requireUser([Role.ADMIN]);
  const parsed = taskSchema.parse({
    title: formData.get("title"),
    description: formData.get("description"),
    deadline: formData.get("deadline"),
    assignedToId: formData.get("assignedToId")
  });

  const task = await prisma.task.create({
    data: {
      title: parsed.title,
      description: parsed.description,
      deadline: parsed.deadline,
      assignedToId: parsed.assignedToId,
      createdById: user.id
    }
  });

  await prisma.notification.create({
    data: {
      userId: parsed.assignedToId,
      taskId: task.id,
      message: "New task assigned: " + task.title + "."
    }
  });

  revalidatePath("/dashboard/tasks");
  revalidatePath("/dashboard/calendar");
  redirect("/dashboard/tasks/" + task.id);
}

export async function updateTaskAction(formData: FormData) {
  await requireUser([Role.ADMIN]);
  const taskId = String(formData.get("taskId") ?? "");
  const parsed = taskSchema.parse({
    title: formData.get("title"),
    description: formData.get("description"),
    deadline: formData.get("deadline"),
    assignedToId: formData.get("assignedToId")
  });

  await prisma.task.update({
    where: { id: taskId },
    data: parsed
  });

  revalidatePath("/dashboard/tasks");
  revalidatePath("/dashboard/tasks/" + taskId);
}

export async function deleteTaskAction(formData: FormData) {
  await requireUser([Role.ADMIN]);
  const taskId = String(formData.get("taskId") ?? "");
  await prisma.task.delete({ where: { id: taskId } });
  revalidatePath("/dashboard/tasks");
  redirect("/dashboard/tasks");
}

export async function updateTaskStatusAction(formData: FormData) {
  const parsed = taskStatusSchema.parse({
    taskId: formData.get("taskId"),
    status: formData.get("status")
  });
  const { user, task } = await requireTaskAccess(parsed.taskId);

  if (user.role === Role.USER && task.assignedToId !== user.id) {
    throw new Error("You can only update your assigned tasks.");
  }

  await prisma.task.update({
    where: { id: parsed.taskId },
    data: {
      status: parsed.status,
      reviewStatus: parsed.status === TaskStatus.COMPLETED ? ReviewStatus.PENDING_REVIEW : ReviewStatus.NOT_SUBMITTED
    }
  });

  revalidatePath("/dashboard/tasks");
  revalidatePath("/dashboard/tasks/" + parsed.taskId);
}

export async function submitFileAction(formData: FormData) {
  const parsed = fileSubmissionSchema.parse({
    taskId: formData.get("taskId"),
    fileUrl: formData.get("fileUrl")
  });
  const { user, task } = await requireTaskAccess(parsed.taskId);

  if (user.role === Role.USER && task.assignedToId !== user.id) {
    throw new Error("You can only submit files for your assigned tasks.");
  }

  await prisma.task.update({
    where: { id: parsed.taskId },
    data: {
      fileUrl: parsed.fileUrl,
      status: TaskStatus.COMPLETED,
      reviewStatus: ReviewStatus.PENDING_REVIEW
    }
  });

  const reviewers = await prisma.user.findMany({
    where: { role: { in: [Role.ADMIN, Role.CONTROLLER] } },
    select: { id: true }
  });

  await prisma.notification.createMany({
    data: reviewers.map((reviewer) => ({
      userId: reviewer.id,
      taskId: parsed.taskId,
      message: "Review requested: " + task.title + "."
    }))
  });

  revalidatePath("/dashboard/tasks");
  revalidatePath("/dashboard/tasks/" + parsed.taskId);
}

export async function reviewTaskAction(formData: FormData) {
  const reviewer = await requireUser([Role.ADMIN, Role.CONTROLLER]);
  const parsed = reviewSchema.parse({
    taskId: formData.get("taskId"),
    approved: formData.get("approved"),
    message: formData.get("message")
  });

  const reviewStatus = parsed.approved === "APPROVED" ? ReviewStatus.APPROVED : ReviewStatus.REJECTED;
  const updated = await prisma.task.update({
    where: { id: parsed.taskId },
    data: { reviewStatus }
  });

  await prisma.notification.create({
    data: {
      userId: updated.assignedToId,
      taskId: updated.id,
      message: reviewStatus === ReviewStatus.APPROVED ? "Approved: " + updated.title + "." : "Changes requested: " + updated.title + "."
    }
  });

  if (parsed.message && parsed.message.trim().length > 0) {
    await prisma.comment.create({
      data: {
        taskId: parsed.taskId,
        userId: reviewer.id,
        message: parsed.message
      }
    });
  }

  revalidatePath("/dashboard/tasks");
  revalidatePath("/dashboard/tasks/" + parsed.taskId);
}

export async function addCommentAction(formData: FormData) {
  const parsed = commentSchema.parse({
    taskId: formData.get("taskId"),
    message: formData.get("message")
  });
  const { user } = await requireTaskAccess(parsed.taskId);

  await prisma.comment.create({
    data: {
      taskId: parsed.taskId,
      userId: user.id,
      message: parsed.message
    }
  });

  revalidatePath("/dashboard/tasks/" + parsed.taskId);
}
