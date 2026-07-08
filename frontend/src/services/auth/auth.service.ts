import { apiClient } from "@/services/http/api-client";
import { tokenService } from "./token.service";
import type { LoginResponse, User } from "@/types/auth";

export interface LoginCredentials {
  email: string;
  password: string;
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const result = await apiClient.post<LoginResponse, LoginCredentials>(
      "/auth/login",
      credentials,
    );
    tokenService.set(result.tokens.accessToken);
    return result;
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post<void>("/auth/logout");
    } finally {
      tokenService.clear();
    }
  },

  async me(): Promise<User> {
    return apiClient.get<User>("/auth/me");
  },
} as const;
