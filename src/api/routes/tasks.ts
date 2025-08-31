import { Router } from 'express';
import { TaskController } from '@/api/controllers/task-controller';
import {
  validate,
  validateBody,
  validateParams,
} from '@/api/middlewares/validation';
import {
  createTaskSchema,
  taskParamsSchema,
  updateTaskSchema,
} from '@/schemas/task';

export function createTaskRoutes(taskController: TaskController): Router {
  const router = Router() as Router;

  // GET /api/tasks - Get all tasks
  router.get('/', taskController.getTasks.bind(taskController));

  // GET /api/tasks/:id - Get task by ID
  router.get(
    '/:id',
    validateParams(taskParamsSchema),
    taskController.getTaskById.bind(taskController)
  );

  // POST /api/tasks - Create new task
  router.post(
    '/',
    validateBody(createTaskSchema),
    taskController.createTask.bind(taskController)
  );

  // PATCH /api/tasks/:id - Update task
  router.patch(
    '/:id',
    validate({
      body: updateTaskSchema,
      params: taskParamsSchema,
    }),
    taskController.updateTask.bind(taskController)
  );

  // DELETE /api/tasks/:id - Delete task
  router.delete(
    '/:id',
    validateParams(taskParamsSchema),
    taskController.deleteTask.bind(taskController)
  );

  return router;
}
