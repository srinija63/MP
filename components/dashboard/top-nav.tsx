import { Bell, LogOut, Menu } from "lucide-react";
import Link from "next/link";
import { logoutAction } from "@/actions/auth-actions";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { initials } from "@/lib/utils";
import type { SessionUser } from "@/types";

export function TopNav({ user, unreadCount }: { user: SessionUser; unreadCount: number }) {
  return (
    <header className="sticky top-0 z-20 border-b bg-white/85 px-4 py-4 backdrop-blur lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="lg:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <div>
            <p className="text-sm text-muted-foreground">Welcome back</p>
            <h2 className="text-lg font-bold">{user.name}</h2>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/dashboard/notifications" className="relative rounded-full border bg-white p-2 transition hover:bg-slate-100">
            <Bell className="h-5 w-5" />
            {unreadCount > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            ) : null}
          </Link>
          <Badge variant="secondary">{user.role.toLowerCase()}</Badge>
          <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white sm:flex">
            {initials(user.name)}
          </div>
          <form action={logoutAction}>
            <Button variant="outline" size="sm">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </form>
        </div>
      </div>
    </header>
  );
}
