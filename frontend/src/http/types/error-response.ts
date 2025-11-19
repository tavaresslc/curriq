export type ErrorResponse = {
  response?: {
    data?: {
      message?: string;
    };
  };
  status?: number;
};