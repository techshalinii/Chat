interface ApiResponse<T> {
  success: boolean;

  message?: string;

  data?: T;
}


// Success Response
export const successResponse = <T>(
  data: T,

  message = "Success"
): ApiResponse<T> => {

  return {
    success: true,
    message,
    data,
  };
};


// Error Response
export const errorResponse = (
  message = "Something went wrong"
) => {

  return {
    success: false,
    message,
  };
};