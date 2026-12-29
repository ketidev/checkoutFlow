export interface ApiResponse<T> {
  success: boolean;
  error: boolean;
  message: string;
  data: T;
}
