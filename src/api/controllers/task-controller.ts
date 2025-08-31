import { Response, Request } from 'express';
import { TaskService } from '@/services/task-service';
import {
  CreateTaskRequest,
  TaskParamsRequest,
  UpdateTaskRequest,
} from '@/types/express';
import { ApiResponse } from '@/utils/api-response';

export class TaskController {
  constructor(private taskService: TaskService) {}

  async getTasks(_req: Request, res: Response): Promise<void> {
    const tasks = await this.taskService.getAllTasks();

    ApiResponse.success(res, tasks);
  }

  async getTaskById(req: TaskParamsRequest, res: Response): Promise<void> {
    const task = await this.taskService.getTaskById(req.params.id);

    ApiResponse.success(res, task);
  }

  async createTask(req: CreateTaskRequest, res: Response): Promise<void> {
    const task = await this.taskService.createTask(req.body);

    ApiResponse.created(res, task);
  }

  async updateTask(req: UpdateTaskRequest, res: Response): Promise<void> {
    const task = await this.taskService.updateTask(req.params.id, req.body);

    ApiResponse.success(res, task);
  }

  async deleteTask(req: TaskParamsRequest, res: Response): Promise<void> {
    await this.taskService.deleteTask(req.params.id);

    ApiResponse.success(res, null);
  }
}
