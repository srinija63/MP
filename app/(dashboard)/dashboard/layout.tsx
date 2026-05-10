import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { TopNav } from "@/components/dashboard/top-nav";
import { requireUser } from "@/lib/auth";
import { ensureDeadlineNotifications } from "@/lib/notifications";
import { prisma } from "@/lib/prisma";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  await ensureDeadlineNotifications(user.role === "USER" ? user.id : undefined);
  const unreadCount = await prisma.notification.count({ where: { userId: user.id, readStatus: false } });

  return (
    <div className="flex min-h-screen">
      <AppSidebar user={user} />
      <div className="min-w-0 flex-1">
        <TopNav user={user} unreadCount={unreadCount} />
        <main className="px-4 py-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
