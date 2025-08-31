import { z } from 'zod';
import { fromZodError } from 'zod-validation-error';
import { Request, Response, NextFunction } from 'express';
import { ValidationError } from '@/utils/errors';

interface ValidationSchemas {
  body?: z.ZodSchema;
  query?: z.ZodSchema;
  params?: z.ZodSchema;
}

export const validate = (schemas: ValidationSchemas) => {
  return async (
    req: Request,
    _res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      if (schemas.body) {
        const result = await schemas.body.parseAsync(req.body);
        req.body = result as Record<string, unknown>;
      }

      if (schemas.query) {
        const result = await schemas.query.parseAsync(req.query);
        req.query = result as Record<string, string | string[] | undefined>;
      }

      if (schemas.params) {
        const result = await schemas.params.parseAsync(req.params);
        req.params = result as Record<string, string>;
      }

      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const validationError = fromZodError(error, {
          prefix: 'Validation failed',
          prefixSeparator: ': ',
          issueSeparator: '; ',
          unionSeparator: ', or ',
          includePath: true,
        });

        next(new ValidationError(validationError.message));
        return;
      }

      next(error);
    }
  };
};

export const validateBody = (schema: z.ZodSchema) => validate({ body: schema });
export const validateQuery = (schema: z.ZodSchema) =>
  validate({ query: schema });
export const validateParams = (schema: z.ZodSchema) =>
  validate({ params: schema });
