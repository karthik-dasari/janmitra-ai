/**
 * In-memory access-token holder.
 *
 * The access token deliberately never touches localStorage (XSS surface);
 * the refresh token lives in an httpOnly cookie managed by the API, so the
 * browser sends it automatically on the refresh call.
 */
let accessToken: string | null = null;

export const tokenService = {
  get(): string | null {
    return accessToken;
  },
  set(token: string): void {
    accessToken = token;
  },
  clear(): void {
    accessToken = null;
  },
} as const;
