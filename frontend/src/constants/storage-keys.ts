/** Namespaced browser-storage keys to avoid collisions across modules. */
export const STORAGE_KEYS = {
  accessToken: "janmitra.auth.access-token",
  preferences: "janmitra.user.preferences",
  sidebar: "janmitra.ui.sidebar",
  locale: "NEXT_LOCALE",
} as const;
