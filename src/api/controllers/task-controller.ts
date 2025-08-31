import { Response } from 'express';
import { TaskService } from '@/services/task-service';
import { CreateTaskRequest } from '@/types/express';
import { ApiResponse } from '@/utils/api-response';

export class TaskController {
  constructor(private taskService: TaskService) {}

  async createTask(req: CreateTaskRequest, res: Response): Promise<void> {
    const task = await this.taskService.createTask(req.body);

    ApiResponse.created(res, task);
  }
}
