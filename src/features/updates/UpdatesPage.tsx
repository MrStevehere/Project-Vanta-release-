
import { Download, RefreshCw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass";
import { Page, PageHeader } from "@/components/ui/layout";
import { useAppInfo } from "@/lib/game";
import { useUi } from "@/stores/ui";

export function UpdatesPage() {
  const { t } = useTranslation("settings");
  const info = useAppInfo();
  const requestUpdateCheck = useUi((st) => st.requestUpdateCheck);

  return (
    <Page>
      <PageHeader
        icon={Download}
        eyebrow="PROJECT VANTA"
        title="Updates"
        subtitle="Check for updates and see what's changed."
      />

      <GlassCard interactive={false} className="flex flex-col gap-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-fg-subtle">
              Version
            </span>
            <span className="font-mono text-3xl font-bold tabular-nums text-fg">
              {info.data
                ? `v${info.data.version}${info.data.debug ? " · dev" : ""}`
                : "…"}
            </span>
          </div>

          {__VANTA_PERSONAL__ ? (
            <span className="text-xs text-fg-subtle">{t("personal:noUpdates")}</span>
          ) : (
            <Button onClick={requestUpdateCheck}>
              <RefreshCw />
              Check For Updates
            </Button>
          )}
        </div>
      </GlassCard>

      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-fg">Changelog</h2>
          <Badge>Latest release</Badge>
        </div>

        <GlassCard interactive={false} className="flex flex-col gap-3 p-5">
          <h3 className="text-base font-semibold text-fg">
            Latest update – v0.4.7
          </h3>
          <p className="text-sm font-medium text-fg-muted">What's new:</p>
          <ul className="list-disc space-y-2 pl-5 text-sm text-fg-muted">
            <li>Improved Discord Rich Presence.</li>
            <li>More convenient access to version and updates.</li>
            <li>Updated the interface and fixed smaller issues and bugs.</li>
          </ul>
        </GlassCard>
      </section>
    </Page>
  );
}
