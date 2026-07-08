import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

interface PlaceholderPageProps {
  title: string;
  description?: string;
}

/** Temporary stand-in for portal routes until their modules ship. */
export async function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  const t = await getTranslations("common");

  return (
    <main
      id="main-content"
      className="flex min-h-screen flex-col items-center justify-center gap-6 p-8 text-center"
    >
      <Badge withDot>{t("comingSoon")}</Badge>
      <h1 className="text-headline-lg text-on-surface">{title}</h1>
      {description && (
        <p className="max-w-md text-body-lg text-on-surface-variant">{description}</p>
      )}
      <Button variant="outline" asChild>
        <Link href={ROUTES.home}>{t("backHome")}</Link>
      </Button>
    </main>
  );
}
