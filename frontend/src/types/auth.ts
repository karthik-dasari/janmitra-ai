export type UserRole = "citizen" | "representative" | "department" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  locale?: string;
}

export interface AuthTokens {
  accessToken: string;
  /** Refresh token travels in an httpOnly cookie; present here only for native clients. */
  refreshToken?: string;
  expiresIn: number;
}

export interface LoginResponse {
  user: User;
  tokens: AuthTokens;
}
