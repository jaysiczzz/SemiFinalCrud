import { TaskRepository } from "@/repositories/task.repository";

interface UpdateTaskData {
  id: string;
  title?: string;
  description?: string;
  dueDate?: string;
  status?: string;
  completed?: boolean;
  userId: string;
}

export async function UpdateTaskService(data: UpdateTaskData) {
  const taskRepository = new TaskRepository();

  try {
    const task = await taskRepository.findByIdAndUser(data.id, data.userId);
    if (!task) {
      return { code: 404, status: "error", message: "Task not found" };
    }

    const updatedTask = await taskRepository.update(data.id, {
      title: data.title ?? task.title,
      description: data.description ?? task.description,
      status: data.status ?? task.status,
      completed: data.completed ?? task.completed,
      dueDate: data.dueDate ? new Date(data.dueDate) : task.dueDate,
    });

    return {
      code: 200,
      status: "success",
      message: "Task updated successfully",
      data: updatedTask,
    };
  } catch (error) {
    console.error("UpdateTaskService error", error);
    return { code: 500, status: "error", message: "Unable to update task" };
  }
}
