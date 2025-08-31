import { PrismaClient } from '@/generated/prisma';
import { connectDatabase, disconnectDatabase } from '@/config/database';
import { TaskService } from '@/services/task-service';
import { TaskRepository } from '@/repositories/task-repository';
import { TaskController } from '@/api/controllers/task-controller';

export interface Dependencies {
  prisma: PrismaClient;
  taskRepository: TaskRepository;
  taskService: TaskService;
  taskController: TaskController;
}

export class DependencyFactory {
  private dependencies: Dependencies | null = null;

  async create(): Promise<Dependencies> {
    if (this.dependencies) {
      return this.dependencies;
    }

    try {
      const prisma = new PrismaClient();
      await connectDatabase(prisma);

      const taskRepository = new TaskRepository(prisma);
      const taskService = new TaskService(taskRepository);
      const taskController = new TaskController(taskService);

      this.dependencies = {
        prisma,
        taskRepository,
        taskService,
        taskController,
      };

      return this.dependencies;
    } catch (error) {
      console.error('❌ Failed to create dependencies:', error);
      throw error;
    }
  }

  async cleanup(): Promise<void> {
    if (this.dependencies?.prisma) {
      await disconnectDatabase(this.dependencies.prisma);
      this.dependencies = null;
    }
  }
}

export const dependencyFactory = new DependencyFactory();
