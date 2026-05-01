import { z } from "zod";

export const updateTaskSchema = z.object({
  params: z.object({
    id: z.string({ message: "Task ID is required" }).uuid(),
  }),
  body: z.object({
    title: z.string().min(3, "Title must be at least 3 characters").optional(),
    description: z.string().optional(),
    dueDate: z.string().datetime({ message: "Invalid due date format" }).optional(),
    status: z.enum(["pending", "in_progress", "completed"]).optional(),
    completed: z.boolean().optional(),
  }),
});
