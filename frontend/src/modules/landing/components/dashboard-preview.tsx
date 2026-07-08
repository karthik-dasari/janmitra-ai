import Image from "next/image";
import { BarChart3, Bot, LayoutDashboard, Map } from "lucide-react";
import { useTranslations } from "next-intl";
import { GlassCard } from "@/components/common/glass-card";
import { cn } from "@/lib/cn";

interface StatWidgetProps {
  label: string;
  value: string;
  valueClassName: string;
}

function StatWidget({ label, value, valueClassName }: StatWidgetProps) {
  return (
    <div className="rounded-lg border border-outline-variant/30 bg-surface p-3 shadow-elevation-1">
      <div className="mb-1 text-[10px] font-semibold tracking-wider text-outline uppercase">
        {label}
      </div>
      <div className={cn("text-xl font-bold", valueClassName)}>{value}</div>
    </div>
  );
}

/**
 * Decorative product mock-up shown in the hero: window chrome, sidebar,
 * stat widgets, city heatmap and a floating AI-assistant card.
 * Purely presentational — hidden from the accessibility tree except the label.
 */
export function DashboardPreview() {
  const t = useTranslations("landing.dashboard");
  const tHero = useTranslations("landing.hero");

  return (
    <GlassCard
      role="img"
      aria-label={tHero("previewLabel")}
      className="relative h-[420px] w-full rotate-[-2deg] overflow-hidden border border-surface-variant p-4 shadow-elevation-5 transition-transform duration-700 ease-emphasized hover:rotate-0 sm:h-[500px] lg:h-[600px]"
    >
      <div aria-hidden className="flex h-full flex-col">
        {/* Window chrome */}
        <div className="mb-4 flex items-center gap-2 px-2">
          <span className="size-3 rounded-full bg-error/50" />
          <span className="size-3 rounded-full bg-sector-roads/50" />
          <span className="size-3 rounded-full bg-priority-low/50" />
          <span className="mx-auto h-6 w-full max-w-sm rounded-md bg-surface-variant/50" />
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-12 gap-4">
          {/* Sidebar mock */}
          <div className="col-span-3 flex flex-col gap-2 rounded-lg bg-surface-container-low p-3">
            <span className="mb-4 h-8 w-2/3 rounded bg-primary/10" />
            <span className="flex h-10 w-full items-center gap-2 rounded border border-outline-variant/30 bg-surface px-2 shadow-elevation-1">
              <LayoutDashboard className="size-4 text-outline" />
            </span>
            <span className="flex h-10 w-full items-center gap-2 rounded bg-surface/50 px-2">
              <Map className="size-4 text-outline/50" />
            </span>
            <span className="flex h-10 w-full items-center gap-2 rounded bg-surface/50 px-2">
              <BarChart3 className="size-4 text-outline/50" />
            </span>
          </div>

          {/* Main content mock */}
          <div className="col-span-9 flex min-h-0 flex-col gap-4">
            <div className="grid grid-cols-3 gap-4">
              <StatWidget
                label={t("activeIssues")}
                value={t("activeIssuesValue")}
                valueClassName="text-sector-healthcare"
              />
              <StatWidget
                label={t("budgetUsed")}
                value={t("budgetUsedValue")}
                valueClassName="text-sector-roads"
              />
              <StatWidget
                label={t("sentiment")}
                value={t("sentimentValue")}
                valueClassName="text-priority-completed"
              />
            </div>

            {/* Heatmap area */}
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-lg border border-outline-variant/30 bg-surface">
              <Image
                src="/images/hero-map.jpg"
                alt=""
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover opacity-80"
              />

              {/* Floating AI assistant */}
              <div className="absolute right-4 bottom-4 w-48 rounded-xl border border-primary/20 p-3 shadow-elevation-4 glass-panel">
                <div className="mb-2 flex items-start gap-2">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary">
                    <Bot className="size-3.5 text-on-primary" />
                  </span>
                  <p className="text-[10px] leading-tight font-medium text-on-surface">
                    {t("aiMessage")}
                  </p>
                </div>
                <span className="block w-full rounded bg-primary/10 py-1 text-center text-[10px] font-semibold text-primary">
                  {t("approveAction")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
