import { z } from "zod";

export const getTaskSchema = z.object({
  params: z.object({
    id: z.string({ message: "Task ID is required" }).uuid(),
  }),
});
