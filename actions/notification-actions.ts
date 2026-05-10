"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function markNotificationsReadAction() {
  const user = await requireUser();
  await prisma.notification.updateMany({
    where: { userId: user.id, readStatus: false },
    data: { readStatus: true }
  });
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/notifications");
}
