import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";
import { DEFAULT_LOCALE, isLocale } from "./config";
import { STORAGE_KEYS } from "@/constants/storage-keys";

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  const requested = cookieStore.get(STORAGE_KEYS.locale)?.value ?? "";
  const locale = isLocale(requested) ? requested : DEFAULT_LOCALE;

  return {
    locale,
    messages: (await import(`../locales/${locale}.json`)).default,
  };
});
