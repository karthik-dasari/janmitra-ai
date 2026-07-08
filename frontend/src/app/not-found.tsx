import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export default async function NotFound() {
  const t = await getTranslations("errors");
  const tCommon = await getTranslations("common");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <p className="font-heading text-display-md text-primary">404</p>
      <h1 className="text-headline-md text-on-surface">{t("notFoundTitle")}</h1>
      <p className="max-w-md text-body-md text-on-surface-variant">{t("notFoundBody")}</p>
      <Button asChild className="mt-4">
        <Link href={ROUTES.home}>{tCommon("backHome")}</Link>
      </Button>
    </main>
  );
}
