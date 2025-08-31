import { Request } from 'express';
import { CreateTask } from '@/schemas/task';

declare global {
  namespace Express {
    interface Request {}
  }
}

export type ValidatedRequest<
  TBody = Record<string, unknown>,
  TQuery = Record<string, string | string[] | undefined>,
  TParams = Record<string, string>,
> = Omit<Request, 'body' | 'query' | 'params'> & {
  body: TBody;
  query: TQuery;
  params: TParams;
};

export interface CreateTaskRequest
  extends ValidatedRequest<
    CreateTask,
    Record<string, never>,
    Record<string, never>
  > {}
