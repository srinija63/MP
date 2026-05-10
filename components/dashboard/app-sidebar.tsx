import { Role } from "@prisma/client";
import { CalendarDays, ClipboardList, LayoutDashboard, Users, Bell } from "lucide-react";
import Link from "next/link";
import type { SessionUser } from "@/types";
import { cn } from "@/lib/utils";

const navItems = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard, roles: [Role.ADMIN, Role.CONTROLLER, Role.USER] },
  { title: "Tasks", href: "/dashboard/tasks", icon: ClipboardList, roles: [Role.ADMIN, Role.CONTROLLER, Role.USER] },
  { title: "Calendar", href: "/dashboard/calendar", icon: CalendarDays, roles: [Role.ADMIN, Role.CONTROLLER, Role.USER] },
  { title: "Notifications", href: "/dashboard/notifications", icon: Bell, roles: [Role.ADMIN, Role.CONTROLLER, Role.USER] },
  { title: "Users", href: "/dashboard/users", icon: Users, roles: [Role.ADMIN] }
];

export function AppSidebar({ user }: { user: SessionUser }) {
  const items = navItems.filter((item) => item.roles.includes(user.role));

  return (
    <aside className="hidden w-72 shrink-0 border-r bg-white/80 px-5 py-6 backdrop-blur lg:block">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400">Photography</p>
        <h1 className="mt-2 text-2xl font-black tracking-tight">Agency Ops</h1>
      </div>
      <nav className="space-y-2">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
            )}
          >
            <item.icon className="h-5 w-5" />
            {item.title}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
