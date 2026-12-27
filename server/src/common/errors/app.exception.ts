import { HttpException } from '@nestjs/common';
import { ERROR_STATUS_CODES, ErrorCode } from './error_codes';
import { ErrorResponse } from './error_response';

export class AppException extends HttpException {
  public readonly errorCode: ErrorCode;
  public readonly data: unknown;

  constructor(
    errorCode: ErrorCode,
    params?: Record<string, string | number>,
    data: unknown = null,
  ) {
    const message = ErrorResponse.getMessage(errorCode, params);

    super(message, ERROR_STATUS_CODES[errorCode]);

    this.errorCode = errorCode;
    this.data = data;
  }
}
