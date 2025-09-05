export class ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  errors?: string[];
  timestamp: string;
  path: string;

  constructor(
    success: boolean,
    message: string,
    data?: T,
    errors?: string[],
    path?: string,
  ) {
    this.success = success;
    this.message = message;
    this.data = data;
    this.errors = errors;
    this.timestamp = new Date().toISOString();
    this.path = path || '';
  }

  static success<T>(
    data: T,
    message = 'Success',
    path?: string,
  ): ApiResponse<T> {
    return new ApiResponse(true, message, data, undefined, path);
  }

  static error(
    message: string,
    errors?: string[],
    path?: string,
  ): ApiResponse<null> {
    return new ApiResponse(false, message, null, errors, path);
  }

  static validationError(errors: string[], path?: string): ApiResponse<null> {
    return new ApiResponse(false, 'Validation failed', null, errors, path);
  }
}
