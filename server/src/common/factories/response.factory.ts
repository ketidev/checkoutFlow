import { ResponseMessage } from '@common/constants/response-message';

export class ResponseFactory {
  static create(message: ResponseMessage, controllerName: string): string {
    const resource = controllerName
      .replace(/Controller$/, '')
      .replace(/([a-z])([A-Z])/g, '$1 $2');

    return message.replace('{resource}', resource);
  }

  static success<T>(message: ResponseMessage, controllerName: string, data: T) {
    return {
      success: true,
      error: false,
      message: this.create(message, controllerName),
      data,
    };
  }
}
