import { PrismaClient, Task } from '@/generated/prisma';
import { CreateTask } from '@/schemas/task';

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
}
