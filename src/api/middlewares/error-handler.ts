import { Request, Response, NextFunction } from 'express';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { ApiResponse } from '@/utils/api-response';
import { AppError } from '@/utils/errors';

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error('[REQUEST ERROR]', {
    message: error.message,
    stack: error.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
  });

  // Handle known operational errors
  if (error instanceof AppError && error.isOperational) {
    ApiResponse.error(
      res,
      error.code,
      error.message,
      error.statusCode,
      undefined
    );
    return;
  }

  // Handle Prisma errors
  if (error.name === 'PrismaClientKnownRequestError') {
    const prismaError = error as PrismaClientKnownRequestError;
    if (prismaError.code === 'P2002') {
      ApiResponse.conflict(res, 'Resource already exists');
      return;
    }
    if (prismaError.code === 'P2025') {
      ApiResponse.notFound(res, 'Resource not found');
      return;
    }
  }

  // Default internal server error
  const details =
    process.env.NODE_ENV === 'development' ? error.stack : undefined;
  ApiResponse.internalError(res, 'Something went wrong', details);
};
