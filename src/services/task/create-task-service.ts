import { TaskRepository } from "@/repositories/task.repository";

interface CreateTaskData {
  title: string;
  description?: string;
  dueDate?: string;
  status?: string;
  completed?: boolean;
  userId: string;
}

export async function CreateTaskService(data: CreateTaskData) {
  const taskRepository = new TaskRepository();

  try {
    if (!data.userId) {
      return { code: 401, status: "error", message: "Authentication required" };
    }

    const task = await taskRepository.create({
      title: data.title,
      description: data.description || null,
      status: data.status || "pending",
      completed: data.completed ?? false,
      dueDate: data.dueDate ? new Date(data.dueDate) : null,
      userId: data.userId,
    });

    return {
      code: 201,
      status: "success",
      message: "Task created successfully",
      data: task,
    };
  } catch (error) {
    console.error("CreateTaskService error", error);
    return { code: 500, status: "error", message: "Unable to create task" };
  }
}
