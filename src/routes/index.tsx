import { createFileRoute, Link } from "@tanstack/react-router";
import { Page, PageHeader, Panel, StatusBadge } from "@/components/common/Page";
import { StatCard } from "@/components/common/StatCard";
import { formatSum, formatNumber } from "@/lib/format";
import { PRODUCTS, RECEIPTS, SALES_TREND, TABLES } from "@/lib/mock-data";
import { useApp } from "@/lib/business";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bosh sahifa — RESCA Universal POS" },
      {
        name: "description",
        content:
          "Kunlik savdo, o'rtacha chek, band stollar va kam qolgan mahsulotlar bo'yicha real vaqt ko'rsatkichlari.",
      },
      { property: "og:title", content: "RESCA boshqaruv paneli" },
      {
        property: "og:description",
        content: "Restoran va chakana savdo ko'rsatkichlari bitta ekranda.",
      },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { t } = useI18n();
  const { hasRestaurant, branch } = useApp();

  const busy = TABLES.filter((x) => x.state !== "free").length;
  const low = PRODUCTS.filter((p) => p.stock <= 10);
  const max = Math.max(...SALES_TREND.map((d) => d.sales));

  return (
    <Page>
      <PageHeader
        title={`Xush kelibsiz, ${branch.name}`}
        subtitle="Bugungi ko'rsatkichlar · 31 avgust 2026"
        actions={
          <Link
            to="/pos"
            className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Kassani ochish
          </Link>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard
          featured
          label={t("kpi.dailySales")}
          value={formatNumber(12480500)}
          unit="so'm"
          delta="▲ 12.4%"
          meta="kechagiga nisbatan"
        />
        <StatCard label={t("kpi.avgCheck")} value={formatNumber(84300)} unit="so'm" meta="148 ta chek" />
        <StatCard
          label={hasRestaurant ? t("kpi.tables") : "Faol kassalar"}
          value={hasRestaurant ? `${busy}/${TABLES.length}` : "4/5"}
          meta={hasRestaurant ? "band stollar" : "smenadagi kassalar"}
        />
        <StatCard label={t("kpi.lowStock")} value={String(low.length)} meta="qayta buyurtma kerak" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Panel title="Haftalik savdo dinamikasi" hint="7 kun" className="lg:col-span-2">
          <div className="flex h-56 items-end gap-3 px-4 py-5">
            {SALES_TREND.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                <span className="tnum text-[10px] text-muted-foreground">
                  {Math.round(d.sales / 100000) / 10}M
                </span>
                <div
                  className="w-full rounded-t-md bg-primary/85 transition-all"
                  style={{ height: `${(d.sales / max) * 150}px` }}
                />
                <span className="text-[11px] font-semibold text-muted-foreground">{d.day}</span>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="So'nggi cheklar" hint="jonli">
          <ul className="divide-y divide-border">
            {RECEIPTS.slice(0, 6).map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-2 px-4 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{r.id}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {r.cashier} · {r.time}
                  </p>
                </div>
                <div className="text-right">
                  <p className="tnum text-sm font-semibold">{formatSum(r.total)}</p>
                  <p className="text-[11px] text-muted-foreground">{r.payment}</p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel title="Kam qolgan mahsulotlar" hint="ogohlantirish">
          <ul className="divide-y divide-border">
            {low.map((p) => (
              <li key={p.id} className="flex items-center justify-between px-4 py-2.5">
                <span className="truncate text-sm">{p.name}</span>
                <StatusBadge tone={p.stock <= 5 ? "danger" : "warn"}>
                  {p.stock} {p.unit}
                </StatusBadge>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Top mahsulotlar" hint="bugun">
          <ul className="divide-y divide-border">
            {PRODUCTS.slice(0, 5).map((p, i) => (
              <li key={p.id} className="flex items-center gap-3 px-4 py-2.5">
                <span className="tnum grid size-7 shrink-0 place-items-center rounded-lg bg-secondary text-xs font-bold">
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1 truncate text-sm">{p.name}</span>
                <span className="tnum text-sm font-semibold">{formatSum(p.price)}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </Page>
  );
}
