import { z } from 'zod';

export const taskParamsSchema = z.object({
  id: z.string().min(1, 'Task ID is required'),
});

export const createTaskSchema = z.object({
  title: z
    .string()
    .min(1, 'Title cannot be empty')
    .max(100, 'Title must be less than 100 characters')
    .trim(),
  color: z.enum([
    'red',
    'orange',
    'yellow',
    'green',
    'blue',
    'indigo',
    'purple',
    'pink',
    'brown',
  ]),
});

export type TaskParams = z.infer<typeof taskParamsSchema>;
export type CreateTask = z.infer<typeof createTaskSchema>;
