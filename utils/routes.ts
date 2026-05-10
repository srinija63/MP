import { Role } from "@prisma/client";

export const roleHomeRoute: Record<Role, string> = {
  ADMIN: "/dashboard",
  CONTROLLER: "/dashboard",
  USER: "/dashboard/tasks"
};

export const protectedRoutePrefix = "/dashboard";
