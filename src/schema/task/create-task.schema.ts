import { z } from "zod";

export const createTaskSchema = z.object({
  body: z.object({
    title: z.string({ message: "Title is required" }).min(3, "Title must be at least 3 characters"),
    description: z.string().optional(),
    dueDate: z.string().datetime({ message: "Invalid due date format" }).optional(),
    status: z.enum(["pending", "in_progress", "completed"]).optional(),
    completed: z.boolean().optional(),
  }),
});
