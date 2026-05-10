import { Role } from "@prisma/client";
import { TaskForm } from "@/components/tasks/task-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function NewTaskPage() {
  await requireUser([Role.ADMIN]);
  const users = await prisma.user.findMany({
    where: { role: Role.USER },
    select: { id: true, name: true, email: true },
    orderBy: { name: "asc" }
  });

  return (
    <Card className="mx-auto max-w-3xl">
      <CardHeader>
        <CardTitle>Create task</CardTitle>
        <CardDescription>Assign work to an editor, set the deadline, and notify them automatically.</CardDescription>
      </CardHeader>
      <CardContent>
        <TaskForm users={users} />
      </CardContent>
    </Card>
  );
}
