import { PrismaClient, Task } from '@/generated/prisma';
import { CreateTask } from '@/schemas/task';

export class TaskRepository {
  constructor(private prisma: PrismaClient) {}

  async create(data: CreateTask): Promise<Task> {
    const task = await this.prisma.task.create({
      data: {
        title: data.title,
        color: data.color,
        completed: false,
      },
    });

    return task;
  }
}
