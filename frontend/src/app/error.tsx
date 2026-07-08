"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("errors");

  useEffect(() => {
    // Wire to observability (Sentry/OTel) when the telemetry module lands.
    console.error("[RouteError]", error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-headline-md text-on-surface">{t("genericTitle")}</h1>
      <p className="max-w-md text-body-md text-on-surface-variant">{t("genericBody")}</p>
      <Button onClick={reset} className="mt-4">
        {t("retry")}
      </Button>
    </main>
  );
}
