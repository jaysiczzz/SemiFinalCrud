import { prisma } from "@/lib/prisma";

export interface TaskData {
  title: string;
  description?: string | null;
  status?: string;
  dueDate?: Date | null;
  completed?: boolean;
  userId: string;
}

export class TaskRepository {
  async create(data: TaskData) {
    return await prisma.task.create({ data });
  }

  async update(id: string, data: Partial<TaskData>) {
    return await prisma.task.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return await prisma.task.delete({ where: { id } });
  }

  async findById(id: string) {
    return await prisma.task.findUnique({ where: { id } });
  }

  async findByIdAndUser(id: string, userId: string) {
    return await prisma.task.findFirst({ where: { id, userId } });
  }

  async findAllByUser(userId: string) {
    return await prisma.task.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
  }
}
