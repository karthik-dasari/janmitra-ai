"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/constants/routes";
import { useScrolled } from "@/hooks/use-scrolled";
import { NAV_LINKS } from "../constants/content";

export function Navbar() {
  const t = useTranslations("landing.nav");
  const tCommon = useTranslations("common");
  const scrolled = useScrolled();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-surface/80 backdrop-blur-md transition-shadow",
        scrolled ? "shadow-elevation-2" : "shadow-elevation-1",
      )}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href={ROUTES.home}
          className="font-heading text-headline-md font-bold tracking-tight text-primary"
          aria-label={tCommon("appName")}
        >
          {tCommon("appName")}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.labelKey}
              href={link.href}
              aria-current={link.active ? "page" : undefined}
              className={cn(
                "text-label-md transition-colors duration-200",
                link.active
                  ? "border-b-2 border-primary pb-1 text-primary opacity-80"
                  : "text-on-surface-variant hover:text-primary",
              )}
            >
              {t(link.labelKey)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Button variant="ghost" size="sm" className="px-4 py-2 text-label-md" asChild>
            <Link href={ROUTES.login}>{t("login")}</Link>
          </Button>
          <Button size="md" asChild>
            <Link href={ROUTES.citizen}>{t("getStarted")}</Link>
          </Button>
        </div>

        <button
          type="button"
          className="rounded-md p-2 text-on-surface md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? tCommon("closeMenu") : tCommon("openMenu")}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? (
            <X aria-hidden className="size-6" />
          ) : (
            <Menu aria-hidden className="size-6" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Primary mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-outline-variant bg-surface md:hidden"
          >
            <div className="flex flex-col gap-2 px-6 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.labelKey}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-body-md transition-colors",
                    link.active
                      ? "bg-primary/5 font-medium text-primary"
                      : "text-on-surface-variant hover:bg-surface-container",
                  )}
                >
                  {t(link.labelKey)}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-outline-variant pt-4">
                <Button variant="outline" asChild>
                  <Link href={ROUTES.login}>{t("login")}</Link>
                </Button>
                <Button asChild>
                  <Link href={ROUTES.citizen}>{t("getStarted")}</Link>
                </Button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
