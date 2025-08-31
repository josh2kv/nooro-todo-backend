import { Router } from 'express';
import { Dependencies } from '@/lib/dependency-factory';

export function createApiRoutes(dependencies: Dependencies): Router {
  const router = Router() as Router;

  return router;
}
