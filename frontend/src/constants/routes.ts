/** Central route registry — never hardcode paths in components. */
export const ROUTES = {
  home: "/",
  login: "/login",
  citizen: "/citizen",
  representative: "/representative",
  department: "/department",
  admin: "/admin",
  aiWorkspace: "/ai",
  settings: "/settings",
  profile: "/profile",
  unauthorized: "/unauthorized",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

/** Routes that require an authenticated session. */
export const PROTECTED_ROUTES: readonly AppRoute[] = [
  ROUTES.citizen,
  ROUTES.representative,
  ROUTES.department,
  ROUTES.admin,
  ROUTES.aiWorkspace,
  ROUTES.settings,
  ROUTES.profile,
];
