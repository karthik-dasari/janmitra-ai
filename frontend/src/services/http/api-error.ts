import { isAxiosError } from "axios";
import type { ApiErrorPayload } from "@/types/api";

/** Normalized error thrown by the API client — the only error shape the UI handles. */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly fieldErrors?: Record<string, string[]>;

  constructor(
    message: string,
    status: number,
    code: string,
    fieldErrors?: Record<string, string[]>,
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }

  get isUnauthorized(): boolean {
    return this.status === 401;
  }

  get isForbidden(): boolean {
    return this.status === 403;
  }

  get isNetworkError(): boolean {
    return this.status === 0;
  }
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;

  if (isAxiosError<ApiErrorPayload>(error)) {
    const payload = error.response?.data;
    return new ApiError(
      payload?.message ?? error.message,
      error.response?.status ?? 0,
      payload?.code ?? error.code ?? "NETWORK_ERROR",
      payload?.errors,
    );
  }

  return new ApiError(error instanceof Error ? error.message : "Unknown error", 0, "UNKNOWN");
}
