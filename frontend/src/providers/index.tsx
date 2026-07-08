import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { ThemeProvider } from "./theme-provider";
import { QueryProvider } from "./query-provider";
import { AuthProvider } from "./auth-provider";
import { ToastProvider } from "./toast-provider";
import { ErrorBoundary } from "./error-boundary";

/** Root provider composition — order matters: theme → intl → query → auth. */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <NextIntlClientProvider>
        <ErrorBoundary>
          <QueryProvider>
            <AuthProvider>
              {children}
              <ToastProvider />
            </AuthProvider>
          </QueryProvider>
        </ErrorBoundary>
      </NextIntlClientProvider>
    </ThemeProvider>
  );
}

export { useAuth } from "./auth-provider";
export { ErrorBoundary } from "./error-boundary";
