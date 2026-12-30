export type ApiResponse<T> =
  | {
      success: true;
      error: false;
      message: string;
      data: T;
    }
  | {
      success: false;
      error: true;
      message: string;
      data: null;
    };
