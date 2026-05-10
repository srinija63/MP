import Link from "next/link";
import { markNotificationsReadAction } from "@/actions/notification-actions";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";

export default async function NotificationsPage() {
  const user = await requireUser();
  const notifications = await prisma.notification.findMany({
    where: { userId: user.id },
    include: { task: { select: { id: true, title: true } } },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="grid gap-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Notifications</h1>
          <p className="mt-2 text-muted-foreground">Deadline reminders, review requests, approvals, and assignment updates.</p>
        </div>
        <form action={markNotificationsReadAction}>
          <Button variant="outline" type="submit">Mark all read</Button>
        </form>
      </div>

      {notifications.length > 0 ? (
        <div className="grid gap-3">
          {notifications.map((notification) => (
            <Card key={notification.id} className={notification.readStatus ? "opacity-75" : ""}>
              <CardContent className="flex flex-col justify-between gap-3 p-5 md:flex-row md:items-center">
                <div>
                  <p className="font-semibold">{notification.message}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{formatDateTime(notification.createdAt)}</p>
                </div>
                {notification.task ? <Button asChild variant="outline" size="sm"><Link href={"/dashboard/tasks/" + notification.task.id}>Open task</Link></Button> : null}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState title="No notifications" description="You are caught up. New reminders and review events will appear here." />
      )}
    </div>
  );
}
