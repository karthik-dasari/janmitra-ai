/** Standard envelope returned by every JanMitra API endpoint. */
export interface ApiResponse<TData> {
  success: boolean;
  data: TData;
  message?: string;
  meta?: PaginationMeta;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface ApiErrorPayload {
  success: false;
  message: string;
  code: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedRequest {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  search?: string;
}
