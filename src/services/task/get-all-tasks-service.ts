import { TaskRepository } from "@/repositories/task.repository";

export async function GetAllTasksService(userId: string) {
  const taskRepository = new TaskRepository();

  try {
    const tasks = await taskRepository.findAllByUser(userId);
    return {
      code: 200,
      status: "success",
      message: "User tasks retrieved successfully",
      data: tasks,
    };
  } catch (error) {
    console.error("GetAllTasksService error", error);
    return { code: 500, status: "error", message: "Unable to fetch tasks" };
  }
}
