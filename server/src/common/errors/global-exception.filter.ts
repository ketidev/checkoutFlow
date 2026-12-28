import { AppException } from '@common/errors/app.exception';
import { ERROR_STATUS_CODES, ErrorCode } from '@common/errors/error_codes';
import { ErrorResponse } from '@common/errors/error_response';
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    if (exception instanceof AppException) {
      const statusCode = ERROR_STATUS_CODES[exception.errorCode];

      response
        .status(statusCode)
        .json(
          ErrorResponse.create(
            exception.errorCode,
            exception.message,
            exception.data,
          ),
        );

      return;
    }

    if (exception instanceof HttpException) {
      const statusCode = exception.getStatus();

      const errorCode = {
        [HttpStatus.BAD_REQUEST]: ErrorCode.BAD_REQUEST,
        [HttpStatus.UNAUTHORIZED]: ErrorCode.UNAUTHORIZED,
        [HttpStatus.FORBIDDEN]: ErrorCode.FORBIDDEN,
        [HttpStatus.NOT_FOUND]: ErrorCode.NOT_FOUND,
        [HttpStatus.CONFLICT]: ErrorCode.ALREADY_EXISTS,
      }[statusCode];

      if (!errorCode) {
        response
          .status(statusCode)
          .json(
            ErrorResponse.create(
              ErrorCode.INTERNAL_SERVER_ERROR,
              ErrorResponse.getMessage(ErrorCode.INTERNAL_SERVER_ERROR),
            ),
          );

        return;
      }

      const exceptionResponse = exception.getResponse();

      const rawMessage =
        typeof exceptionResponse === 'object' &&
        exceptionResponse !== null &&
        'message' in exceptionResponse
          ? exceptionResponse.message
          : exception.message;

      const message = Array.isArray(rawMessage)
        ? rawMessage.join(', ')
        : typeof rawMessage === 'string'
          ? rawMessage
          : exception.message;

      response
        .status(statusCode)
        .json(ErrorResponse.create(errorCode, message));

      return;
    }

    this.logger.error(
      `Unhandled exception occurred: ${request.method} ${request.url}`,
      exception instanceof Error ? exception.stack : String(exception),
    );

    response
      .status(HttpStatus.INTERNAL_SERVER_ERROR)
      .json(
        ErrorResponse.create(
          ErrorCode.INTERNAL_SERVER_ERROR,
          ErrorResponse.getMessage(ErrorCode.INTERNAL_SERVER_ERROR),
        ),
      );
  }
}
