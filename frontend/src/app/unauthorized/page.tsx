import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = { title: "Unauthorized" };

export default async function UnauthorizedPage() {
  const t = await getTranslations("errors");
  const tCommon = await getTranslations("common");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <p className="font-heading text-display-md text-error">403</p>
      <h1 className="text-headline-md text-on-surface">{t("unauthorizedTitle")}</h1>
      <p className="max-w-md text-body-md text-on-surface-variant">{t("unauthorizedBody")}</p>
      <Button asChild className="mt-4">
        <Link href={ROUTES.home}>{tCommon("backHome")}</Link>
      </Button>
    </main>
  );
}
