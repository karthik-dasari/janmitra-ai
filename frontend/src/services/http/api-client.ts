import axios, { type AxiosError, type AxiosInstance, type AxiosRequestConfig } from "axios";
import { env } from "@/config/env";
import type { ApiResponse } from "@/types/api";
import { tokenService } from "@/services/auth/token.service";
import { toApiError } from "./api-error";

const REFRESH_ENDPOINT = "/auth/refresh";
const MAX_RETRIES = 2;
const RETRYABLE_STATUS = new Set([408, 425, 429, 502, 503, 504]);

interface RetriableConfig extends AxiosRequestConfig {
  _retryCount?: number;
  _isRetryAfterRefresh?: boolean;
}

export const httpClient: AxiosInstance = axios.create({
  baseURL: env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 30_000,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

/* ---- Request: attach bearer token ------------------------------------- */
httpClient.interceptors.request.use((config) => {
  const token = tokenService.get();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* ---- Response: single-flight token refresh + bounded retry ------------ */
let refreshPromise: Promise<string> | null = null;

async function refreshAccessToken(): Promise<string> {
  refreshPromise ??= axios
    .post<ApiResponse<{ accessToken: string }>>(
      `${env.NEXT_PUBLIC_API_BASE_URL}${REFRESH_ENDPOINT}`,
      undefined,
      { withCredentials: true },
    )
    .then((response) => {
      const token = response.data.data.accessToken;
      tokenService.set(token);
      return token;
    })
    .finally(() => {
      refreshPromise = null;
    });
  return refreshPromise;
}

function isRetryable(error: AxiosError): boolean {
  if (!error.response) return error.code !== "ERR_CANCELED";
  return RETRYABLE_STATUS.has(error.response.status);
}

httpClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const config = (error.config ?? {}) as RetriableConfig;

    // 401 → refresh once, then replay the original request.
    if (
      error.response?.status === 401 &&
      !config._isRetryAfterRefresh &&
      !config.url?.includes(REFRESH_ENDPOINT)
    ) {
      try {
        await refreshAccessToken();
        config._isRetryAfterRefresh = true;
        return await httpClient.request(config);
      } catch {
        tokenService.clear();
        throw toApiError(error);
      }
    }

    // Transient failures → exponential backoff, bounded.
    const retryCount = config._retryCount ?? 0;
    if (isRetryable(error) && retryCount < MAX_RETRIES) {
      config._retryCount = retryCount + 1;
      const delay = 300 * 2 ** retryCount;
      await new Promise((resolve) => setTimeout(resolve, delay));
      return httpClient.request(config);
    }

    throw toApiError(error);
  },
);

/* ---- Typed convenience wrappers ---------------------------------------- */
export const apiClient = {
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await httpClient.get<ApiResponse<T>>(url, config);
    return response.data.data;
  },
  async post<T, TBody = unknown>(
    url: string,
    body?: TBody,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response = await httpClient.post<ApiResponse<T>>(url, body, config);
    return response.data.data;
  },
  async put<T, TBody = unknown>(
    url: string,
    body?: TBody,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response = await httpClient.put<ApiResponse<T>>(url, body, config);
    return response.data.data;
  },
  async patch<T, TBody = unknown>(
    url: string,
    body?: TBody,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response = await httpClient.patch<ApiResponse<T>>(url, body, config);
    return response.data.data;
  },
  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await httpClient.delete<ApiResponse<T>>(url, config);
    return response.data.data;
  },
} as const;

/** Create an AbortSignal bundle for cancellable queries/mutations. */
export function createCancellation(): { signal: AbortSignal; cancel: (reason?: string) => void } {
  const controller = new AbortController();
  return { signal: controller.signal, cancel: (reason) => controller.abort(reason) };
}
