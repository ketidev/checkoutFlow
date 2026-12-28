import { ErrorCode } from '@common/errors/error_codes';
import errorMessages from '@common/errors/error_messages.json';

export class ErrorResponse {
  static getMessage(
    errorCode: ErrorCode,
    params: Record<string, string | number> = {},
  ): string {
    const errorData = errorMessages[errorCode];

    if (!errorData) {
      throw new Error(`Error message not configured: ${errorCode}`);
    }

    return errorData.message.replace(/\{(\w+)\}/g, (match, key: string) =>
      String(params[key] ?? match),
    );
  }

  static create(errorCode: ErrorCode, message: string, data: unknown = null) {
    return {
      success: false,
      error: true,
      code: errorCode,
      message,
      data,
    };
  }
}
