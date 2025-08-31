import { Router } from 'express';
import { TaskController } from '@/api/controllers/task-controller';
import { validateBody } from '@/api/middlewares/validation';
import { createTaskSchema } from '@/schemas/task';

export function createTaskRoutes(taskController: TaskController): Router {
  const router = Router() as Router;

  // POST /api/tasks - Create new task
  router.post(
    '/',
    validateBody(createTaskSchema),
    taskController.createTask.bind(taskController)
  );

  return router;
}
