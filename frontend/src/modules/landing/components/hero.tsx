import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/container";
import { FadeIn } from "@/components/common/motion";
import { ROUTES } from "@/constants/routes";
import { DashboardPreview } from "./dashboard-preview";

export function Hero() {
  const t = useTranslations("landing.hero");

  return (
    <section id="product" className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32">
      {/* Ambient background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-surface-container-low to-surface-container" />
        <div className="absolute top-20 left-[-10%] size-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute right-[-5%] bottom-[-10%] size-[40rem] rounded-full bg-secondary/5 blur-3xl" />
      </div>

      <Container className="grid items-center gap-8 lg:grid-cols-2">
        <div className="max-w-2xl">
          <FadeIn>
            <Badge withDot className="mb-6">
              {t("badge")}
            </Badge>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1 className="mb-6 text-4xl leading-tight font-bold tracking-tight text-on-surface sm:text-[48px] sm:leading-[56px]">
              {t("titleLead")} <span className="text-primary">{t("titleHighlight")}</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="mb-10 text-lg leading-relaxed text-on-surface-variant">{t("subtitle")}</p>
          </FadeIn>

          <FadeIn delay={0.3} className="flex flex-col gap-4 sm:flex-row">
            <Button variant="elevated" size="lg" className="group" asChild>
              <Link href={ROUTES.citizen}>
                {t("launchPlatform")}
                <ArrowRight
                  aria-hidden
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="#demo">
                <PlayCircle aria-hidden />
                {t("watchDemo")}
              </Link>
            </Button>
          </FadeIn>
        </div>

        <FadeIn delay={0.2} distance={32}>
          <DashboardPreview />
        </FadeIn>
      </Container>
    </section>
  );
}
