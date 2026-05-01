import { TaskRepository } from "@/repositories/task.repository";

export async function DeleteTaskService(id: string, userId: string) {
  const taskRepository = new TaskRepository();

  try {
    const task = await taskRepository.findByIdAndUser(id, userId);
    if (!task) {
      return { code: 404, status: "error", message: "Task not found" };
    }

    await taskRepository.delete(id);

    return {
      code: 200,
      status: "success",
      message: "Task deleted successfully",
    };
  } catch (error) {
    console.error("DeleteTaskService error", error);
    return { code: 500, status: "error", message: "Unable to delete task" };
  }
}
