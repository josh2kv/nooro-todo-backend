import { Router } from 'express';
import { Dependencies } from '@/lib/dependency-factory';
import { createTaskRoutes } from './tasks';

export function createApiRoutes(dependencies: Dependencies): Router {
  const router = Router() as Router;

  const taskRoutes = createTaskRoutes(dependencies.taskController);
  router.use('/tasks', taskRoutes);

  return router;
}
