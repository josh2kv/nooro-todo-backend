import { z } from 'zod';

export const taskColorSchema = z.enum([
  'red',
  'orange',
  'yellow',
  'green',
  'blue',
  'indigo',
  'purple',
  'pink',
  'brown',
]);

export const taskParamsSchema = z.object({
  id: z.string().min(1, 'Task ID is required'),
});

export const createTaskSchema = z.object({
  title: z
    .string()
    .min(1, 'Title cannot be empty')
    .max(100, 'Title must be less than 100 characters')
    .trim(),
  color: taskColorSchema,
});

export const updateTaskSchema = z
  .object({
    title: z
      .string()
      .min(1, 'Title cannot be empty')
      .max(100, 'Title must be less than 100 characters')
      .trim()
      .optional(),
    color: taskColorSchema.optional(),
    completed: z.boolean().optional(),
  })
  .refine(data => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export type TaskParams = z.infer<typeof taskParamsSchema>;
export type CreateTask = z.infer<typeof createTaskSchema>;
export type UpdateTask = z.infer<typeof updateTaskSchema>;
