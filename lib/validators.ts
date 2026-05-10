import { Role, TaskStatus } from "@prisma/client";
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const userSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Use a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.nativeEnum(Role)
});

export const updateUserSchema = z.object({
  userId: z.string().min(1),
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Use a valid email"),
  role: z.nativeEnum(Role)
});

export const taskSchema = z.object({
  title: z.string().min(3, "Title is required"),
  description: z.string().min(8, "Description is required"),
  deadline: z.coerce.date(),
  assignedToId: z.string().min(1, "Assignee is required")
});

export const taskStatusSchema = z.object({
  taskId: z.string().min(1),
  status: z.nativeEnum(TaskStatus)
});

export const fileSubmissionSchema = z.object({
  taskId: z.string().min(1),
  fileUrl: z.string().url("Upload a file or paste a valid link")
});

export const reviewSchema = z.object({
  taskId: z.string().min(1),
  approved: z.enum(["APPROVED", "REJECTED"]),
  message: z.string().optional()
});

export const commentSchema = z.object({
  taskId: z.string().min(1),
  message: z.string().min(2, "Comment cannot be empty")
});
