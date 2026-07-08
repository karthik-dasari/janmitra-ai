import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants/storage-keys";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/config";

/**
 * User preferences that must survive reloads.
 * Theme itself is owned by next-themes and language routing by next-intl —
 * this store mirrors the user's *choice* so it can sync to the profile API.
 */
interface PreferencesState {
  locale: Locale;
  reducedMotion: boolean;
  compactMode: boolean;
  setLocale: (locale: Locale) => void;
  setReducedMotion: (value: boolean) => void;
  setCompactMode: (value: boolean) => void;
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      locale: DEFAULT_LOCALE,
      reducedMotion: false,
      compactMode: false,
      setLocale: (locale) => set({ locale }),
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),
      setCompactMode: (compactMode) => set({ compactMode }),
    }),
    { name: STORAGE_KEYS.preferences },
  ),
);
