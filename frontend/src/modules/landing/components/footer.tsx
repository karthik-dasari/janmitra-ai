import { Globe, Share2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { FOOTER_COLUMNS } from "../constants/content";

export function Footer() {
  const t = useTranslations("landing.footer");
  const tCommon = useTranslations("common");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-outline-variant bg-surface-container-high">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-6 px-6 py-8 md:grid-cols-4 lg:grid-cols-6">
        <div className="col-span-2 mb-8 lg:col-span-2 lg:mb-0">
          <p className="mb-4 font-heading text-headline-sm font-bold text-on-surface">
            {tCommon("appName")}
          </p>
          <p className="mb-6 text-body-md text-on-surface-variant">{t("tagline", { year })}</p>
          <div className="flex gap-4">
            <a
              href="#website"
              aria-label={t("website")}
              className="text-on-surface-variant transition-colors hover:text-primary"
            >
              <Globe aria-hidden className="size-5" />
            </a>
            <a
              href="#share"
              aria-label={t("share")}
              className="text-on-surface-variant transition-colors hover:text-primary"
            >
              <Share2 aria-hidden className="size-5" />
            </a>
          </div>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <nav
            key={column.titleKey}
            aria-label={t(column.titleKey)}
            className={column.titleKey === "support" ? "col-span-2 lg:col-span-2" : "col-span-1"}
          >
            <h2 className="mb-4 text-label-md font-bold text-on-surface">{t(column.titleKey)}</h2>
            <ul className="space-y-3">
              {column.links.map((link) => (
                <li key={link.labelKey}>
                  <a
                    href={link.href}
                    className="text-body-md text-on-surface-variant underline transition-colors hover:text-primary"
                  >
                    {t(link.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
