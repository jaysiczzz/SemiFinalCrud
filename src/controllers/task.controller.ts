import { Request, Response } from "express";
import { CreateTaskService, UpdateTaskService, DeleteTaskService, GetTaskService, GetAllTasksService } from "@/services/task";

export class TaskController {
  public createTask = async (req: Request, res: Response) => {
    const { title, description, dueDate, status, completed } = req.body ?? {};
    const userId = (req as any).user?.sub;

    const result = await CreateTaskService({ title, description, dueDate, status, completed, userId });
    return res.status(result.code).json(result);
  };

  public getMyTasks = async (req: Request, res: Response) => {
    const userId = (req as any).user?.sub;
    const result = await GetAllTasksService(userId);
    return res.status(result.code).json(result);
  };

  public getTask = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const userId = (req as any).user?.sub;
    const result = await GetTaskService(id, userId);
    return res.status(result.code).json(result);
  };

  public updateTask = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const { title, description, dueDate, status, completed } = req.body ?? {};
    const userId = (req as any).user?.sub;

    const result = await UpdateTaskService({ id, title, description, dueDate, status, completed, userId });
    return res.status(result.code).json(result);
  };

  public deleteTask = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const userId = (req as any).user?.sub;
    const result = await DeleteTaskService(id, userId);
    return res.status(result.code).json(result);
  };
}
