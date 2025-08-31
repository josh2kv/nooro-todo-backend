import { TaskRepository } from '@/repositories/task-repository';
import { Task } from '@/generated/prisma';
import { CreateTask, UpdateTask } from '@/schemas/task';
import { NotFoundError } from '@/utils/errors';

export class TaskService {
  constructor(private taskRepository: TaskRepository) {}

  async getAllTasks(): Promise<Task[]> {
    return await this.taskRepository.findAll();
  }

  async getTaskById(id: string): Promise<Task | null> {
    const task = await this.taskRepository.findById(id);
    if (!task) throw new NotFoundError('Task not found');

    return task;
  }

  async createTask(data: CreateTask): Promise<Task> {
    return await this.taskRepository.create(data);
  }

  async updateTask(id: string, data: UpdateTask): Promise<Task> {
    const existingTask = await this.taskRepository.findById(id);
    if (!existingTask) throw new NotFoundError('Task not found');

    return await this.taskRepository.update(id, data);
  }

  async deleteTask(id: string): Promise<void> {
    const existingTask = await this.taskRepository.findById(id);
    if (!existingTask) throw new NotFoundError('Task not found');

    await this.taskRepository.delete(id);
  }
}
