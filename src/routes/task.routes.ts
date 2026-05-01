import { Router } from "express";
import { TaskController } from "@/controllers/task.controller";
import { AuthMiddleware } from "@/middlewares/auth-middleware";
import { validateSchema } from "@/middlewares/validate-schema";
import { createTaskSchema, updateTaskSchema, getTaskSchema } from "@/schema/task";

const router = Router();
const taskController = new TaskController();
const auth = new AuthMiddleware();

router.post("/v1/create-task", auth.execute, validateSchema(createTaskSchema), taskController.createTask);
router.get("/v1/my-tasks", auth.execute, taskController.getMyTasks);
router.get("/v1/task/:id", auth.execute, validateSchema(getTaskSchema), taskController.getTask);
router.put("/v1/update-task/:id", auth.execute, validateSchema(updateTaskSchema), taskController.updateTask);
router.delete("/v1/delete-task/:id", auth.execute, validateSchema(getTaskSchema), taskController.deleteTask);

export default router;
