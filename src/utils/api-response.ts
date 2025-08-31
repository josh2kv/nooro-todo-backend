import { Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { SuccessResponse, ErrorResponse } from '@/types/api';

export class ApiResponse {
  /**
   * Send a successful response
   */
  static success<T>(
    res: Response,
    data: T,
    statusCode: StatusCodes = StatusCodes.OK
  ): Response {
    const response: SuccessResponse<T> = {
      success: true,
      data,
    };
    return res.status(statusCode).json(response);
  }

  /**
   * Send a successful response with 201 Created status
   */
  static created<T>(res: Response, data: T): Response {
    return this.success(res, data, StatusCodes.CREATED);
  }

  /**
   * Send an error response
   */
  static error(
    res: Response,
    code: string,
    message: string,
    statusCode: StatusCodes = StatusCodes.BAD_REQUEST,
    details?: unknown
  ): Response {
    const response: ErrorResponse = {
      success: false,
      error: {
        code,
        message,
        ...(details ? { details } : {}),
      },
    };
    return res.status(statusCode).json(response);
  }

  /**
   * Send a 400 Bad Request error
   */
  static badRequest(
    res: Response,
    message: string,
    details?: unknown
  ): Response {
    return this.error(
      res,
      'BAD_REQUEST',
      message,
      StatusCodes.BAD_REQUEST,
      details
    );
  }

  /**
   * Send a 401 Unauthorized error
   */
  static unauthorized(
    res: Response,
    message: string = 'Unauthorized'
  ): Response {
    return this.error(
      res,
      'UNAUTHORIZED',
      message,
      StatusCodes.UNAUTHORIZED,
      undefined
    );
  }

  /**
   * Send a 403 Forbidden error
   */
  static forbidden(res: Response, message: string = 'Forbidden'): Response {
    return this.error(
      res,
      'FORBIDDEN',
      message,
      StatusCodes.FORBIDDEN,
      undefined
    );
  }

  /**
   * Send a 404 Not Found error
   */
  static notFound(
    res: Response,
    message: string = 'Resource not found'
  ): Response {
    return this.error(
      res,
      'NOT_FOUND',
      message,
      StatusCodes.NOT_FOUND,
      undefined
    );
  }

  /**
   * Send a 409 Conflict error
   */
  static conflict(
    res: Response,
    message: string = 'Resource already exists'
  ): Response {
    return this.error(
      res,
      'CONFLICT',
      message,
      StatusCodes.CONFLICT,
      undefined
    );
  }

  /**
   * Send a 422 Unprocessable Entity error
   */
  static validationError(
    res: Response,
    message: string,
    details?: unknown
  ): Response {
    return this.error(
      res,
      'VALIDATION_ERROR',
      message,
      StatusCodes.UNPROCESSABLE_ENTITY,
      details
    );
  }

  /**
   * Send a 500 Internal Server Error
   */
  static internalError(
    res: Response,
    message: string = 'Internal server error',
    details?: unknown
  ): Response {
    return this.error(
      res,
      'INTERNAL_ERROR',
      message,
      StatusCodes.INTERNAL_SERVER_ERROR,
      details
    );
  }
}
