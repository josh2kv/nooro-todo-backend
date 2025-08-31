import { TaskRepository } from '@/repositories/task-repository';
import { Task } from '@/generated/prisma';
import { CreateTask } from '@/schemas/task';

export class TaskService {
  constructor(private taskRepository: TaskRepository) {}

  async createTask(data: CreateTask): Promise<Task> {
    const task = await this.taskRepository.create(data);

    return task;
  }
}
