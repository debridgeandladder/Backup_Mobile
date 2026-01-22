export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface APIResponse<T> {
  success: boolean;
  data: T;
};

export interface PaginatedResponse<T, K extends string> {
  success: boolean;
  data: {
    [P in K]: T[];
  } & {
    pagination: {
      total: number;
      page: number;
      limit: number;
      totalPages: number;
    };
  };
}
