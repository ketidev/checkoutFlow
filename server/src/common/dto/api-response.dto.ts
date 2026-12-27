export class ApiResponseDto<T> {
  success!: boolean;
  error!: boolean;
  message!: string;
  data!: T | null;
}