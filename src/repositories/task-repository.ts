import { PrismaClient, Task } from '@/generated/prisma';
import { CreateTask, UpdateTask } from '@/schemas/task';

export class TaskRepository {
  constructor(private prisma: PrismaClient) {}

  async findAll(): Promise<Task[]> {
    return await this.prisma.task.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findById(id: string): Promise<Task | null> {
    return await this.prisma.task.findUnique({
      where: { id },
    });
  }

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

  async update(id: string, data: UpdateTask): Promise<Task> {
    const updateData: Partial<UpdateTask> = {};

    if (data.title !== undefined) updateData.title = data.title;
    if (data.color !== undefined) updateData.color = data.color;
    if (data.completed !== undefined) updateData.completed = data.completed;

    return await this.prisma.task.update({
      where: { id },
      data: updateData,
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.task.delete({
      where: { id },
    });
  }
}
