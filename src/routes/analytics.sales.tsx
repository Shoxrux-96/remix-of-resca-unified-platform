import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHeader, Panel } from "@/components/common/Page";
import { StatCard } from "@/components/common/StatCard";
import { formatSum } from "@/lib/format";
import { PRODUCTS, SALES_TREND } from "@/lib/mock-data";

export const Route = createFileRoute("/analytics/sales")({
  head: () => ({
    meta: [
      { title: "Savdo tahlili — RESCA" },
      {
        name: "description",
        content: "Haftalik savdo dinamikasi, ABC tahlil va soatlik yuklama hisobotlari.",
      },
      { property: "og:title", content: "RESCA savdo analitikasi" },
      { property: "og:description", content: "Savdo trendlari va ABC tahlili bitta ekranda." },
    ],
  }),
  component: AnalyticsPage,
});

const HOURS = [4, 6, 9, 14, 22, 38, 52, 61, 48, 35, 44, 58, 40, 26, 12];

function AnalyticsPage() {
  const max = Math.max(...SALES_TREND.map((d) => d.sales));
  const maxHour = Math.max(...HOURS);
  const week = SALES_TREND.reduce((s, d) => s + d.sales, 0);

  return (
    <Page>
      <PageHeader title="Savdo tahlili" subtitle="Oxirgi 7 kun kesimida" />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard featured label="Haftalik savdo" value={(week / 1_000_000).toFixed(1)} unit="mln so'm" delta="▲ 9.2%" />
        <StatCard label="Cheklar" value="1 284" meta="7 kun" />
        <StatCard label="O'rtacha chek" value="52 300" unit="so'm" />
        <StatCard label="Eng yuqori kun" value="Shanba" meta="13.9 mln so'm" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel title="Kunlik dinamika" hint="7 kun">
          <div className="flex h-56 items-end gap-3 px-4 py-5">
            {SALES_TREND.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-md bg-primary/85"
                  style={{ height: `${(d.sales / max) * 160}px` }}
                />
                <span className="text-[11px] font-semibold text-muted-foreground">{d.day}</span>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Soatlik yuklama" hint="08:00 – 22:00">
          <div className="flex h-56 items-end gap-1 px-4 py-5">
            {HOURS.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-chart-2"
                style={{ height: `${(h / maxHour) * 170}px` }}
                title={`${8 + i}:00 — ${h} chek`}
              />
            ))}
          </div>
        </Panel>
      </div>

      <Panel className="mt-4" title="ABC tahlil" hint="tushum ulushi">
        <ul className="divide-y divide-border">
          {PRODUCTS.slice(0, 8).map((p, i) => {
            const share = 26 - i * 2.6;
            return (
              <li key={p.id} className="flex items-center gap-3 px-4 py-2.5">
                <span className="w-40 shrink-0 truncate text-sm font-semibold">{p.name}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${share * 3.4}%` }} />
                </div>
                <span className="tnum w-14 text-right text-xs text-muted-foreground">
                  {share.toFixed(1)}%
                </span>
                <span className="tnum hidden w-32 text-right text-sm font-semibold sm:block">
                  {formatSum(p.price * 40)}
                </span>
              </li>
            );
          })}
        </ul>
      </Panel>
    </Page>
  );
}
