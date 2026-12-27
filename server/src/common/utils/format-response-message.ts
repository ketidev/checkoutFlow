import { ResponseMessage } from '../constants/response-message';

export function formatResponseMessage(
  message: ResponseMessage,
  resource: string,
): string {
  return message.replace('{resource}', resource);
}
