import { ERROR_STATUS_CODES, ErrorCode } from '@common/errors/error_codes';
import { ErrorResponse } from '@common/errors/error_response';
import { HttpException } from '@nestjs/common';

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
