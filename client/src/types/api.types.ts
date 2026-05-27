export interface IUploadResponse {
  success: boolean;
  url: string;
  message?: string;
}

export interface IApiError {
  success: false;
  message: string;
  status: number;
}

export interface IApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
