import { TaskRepository } from '@/repositories/task-repository';
import { Task } from '@/generated/prisma';
import { CreateTask } from '@/schemas/task';

export class TaskService {
  constructor(private taskRepository: TaskRepository) {}

  async getAllTasks(): Promise<Task[]> {
    return await this.taskRepository.findAll();
  }

  async getTaskById(id: string): Promise<Task | null> {
    return await this.taskRepository.findById(id);
  }

  async createTask(data: CreateTask): Promise<Task> {
    return await this.taskRepository.create(data);
  }
}
