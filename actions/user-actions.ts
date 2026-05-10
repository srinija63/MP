"use server";

import bcrypt from "bcryptjs";
import { Role } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updateUserSchema, userSchema } from "@/lib/validators";

export async function createUserAction(formData: FormData) {
  await requireUser([Role.ADMIN]);

  const parsed = userSchema.parse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    role: formData.get("role")
  });

  const password = await bcrypt.hash(parsed.password, 12);
  await prisma.user.create({
    data: {
      name: parsed.name,
      email: parsed.email.toLowerCase(),
      password,
      role: parsed.role
    }
  });

  revalidatePath("/dashboard/users");
  redirect("/dashboard/users");
}

export async function deleteUserAction(formData: FormData) {
  const currentUser = await requireUser([Role.ADMIN]);
  const userId = String(formData.get("userId") ?? "");

  if (userId === currentUser.id) {
    throw new Error("You cannot delete your own account.");
  }

  await prisma.user.delete({ where: { id: userId } });
  revalidatePath("/dashboard/users");
}

export async function updateUserAction(formData: FormData) {
  const currentUser = await requireUser([Role.ADMIN]);
  const parsed = updateUserSchema.parse({
    userId: formData.get("userId"),
    name: formData.get("name"),
    email: formData.get("email"),
    role: formData.get("role")
  });

  const nextRole = parsed.userId === currentUser.id ? Role.ADMIN : parsed.role;

  await prisma.user.update({
    where: { id: parsed.userId },
    data: {
      name: parsed.name,
      email: parsed.email.toLowerCase(),
      role: nextRole
    }
  });

  revalidatePath("/dashboard/users");
}
