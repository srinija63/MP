import { Role } from "@prisma/client";

export const adminRoles = [Role.ADMIN];
export const controllerRoles = [Role.ADMIN, Role.CONTROLLER];
export const staffRoles = [Role.ADMIN, Role.CONTROLLER, Role.USER];

export function dashboardPath(role: Role) {
  if (role === Role.ADMIN) return "/dashboard";
  if (role === Role.CONTROLLER) return "/dashboard";
  return "/dashboard/tasks";
}

export function canManageTasks(role: Role) {
  return role === Role.ADMIN;
}

export function canReview(role: Role) {
  return role === Role.ADMIN || role === Role.CONTROLLER;
}
