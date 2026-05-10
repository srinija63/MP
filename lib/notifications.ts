import { TaskStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";

export async function ensureDeadlineNotifications(userId?: string) {
  const now = new Date();
  const inThreeDays = new Date(Date.now() + 1000 * 60 * 60 * 24 * 3);

  const tasks = await prisma.task.findMany({
    where: {
      status: { not: TaskStatus.COMPLETED },
      deadline: { gte: now, lte: inThreeDays },
      ...(userId ? { assignedToId: userId } : {})
    },
    include: { assignedTo: true }
  });

  await Promise.all(
    tasks.map(async (task) => {
      const existing = await prisma.notification.findFirst({
        where: {
          userId: task.assignedToId,
          taskId: task.id,
          message: { startsWith: "Deadline reminder:" }
        }
      });

      if (!existing) {
        await prisma.notification.create({
          data: {
            userId: task.assignedToId,
            taskId: task.id,
            message: "Deadline reminder: " + task.title + " is due on " + formatDate(task.deadline) + "."
          }
        });
      }
    })
  );
}
