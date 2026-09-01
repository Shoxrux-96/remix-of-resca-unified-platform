import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHeader, Panel, StatusBadge } from "@/components/common/Page";
import { StatCard } from "@/components/common/StatCard";
import { formatSum, formatQty } from "@/lib/format";
import { PRODUCTS } from "@/lib/mock-data";

export const Route = createFileRoute("/inventory/stock")({
  head: () => ({
    meta: [
      { title: "Ombor qoldiqlari — RESCA" },
      {
        name: "description",
        content: "Filial bo'yicha real qoldiqlar, ombor qiymati va qayta buyurtma nuqtalari.",
      },
      { property: "og:title", content: "RESCA ombor qoldiqlari" },
      { property: "og:description", content: "Qoldiq, tannarx qiymati va kritik zaxira nazorati." },
    ],
  }),
  component: StockPage,
});

function StockPage() {
  const value = PRODUCTS.reduce((s, p) => s + p.cost * p.stock, 0);
  const low = PRODUCTS.filter((p) => p.stock <= 10);

  return (
    <Page>
      <PageHeader title="Ombor qoldiqlari" subtitle="Toshkent markaz · real vaqt" />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard featured label="Ombor qiymati" value={(value / 1_000_000).toFixed(1)} unit="mln so'm" />
        <StatCard label="Pozitsiyalar" value={String(PRODUCTS.length)} meta="faol SKU" />
        <StatCard label="Kritik zaxira" value={String(low.length)} meta="10 dona va undan kam" />
        <StatCard label="Inventarizatsiya" value="4" meta="kun oldin" />
      </div>

      <Panel className="mt-4" title="Qoldiqlar jadvali" hint="barcha SKU">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-secondary/60 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Mahsulot</th>
                <th className="px-4 py-2.5 font-semibold">Kategoriya</th>
                <th className="px-4 py-2.5 text-right font-semibold">Qoldiq</th>
                <th className="px-4 py-2.5 text-right font-semibold">Tannarx qiymati</th>
                <th className="px-4 py-2.5 text-right font-semibold">Holat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {PRODUCTS.map((p) => (
                <tr key={p.id} className="hover:bg-secondary/40">
                  <td className="px-4 py-2.5 font-semibold">{p.name}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{p.category}</td>
                  <td className="tnum px-4 py-2.5 text-right">{formatQty(p.stock, p.unit)}</td>
                  <td className="tnum px-4 py-2.5 text-right">{formatSum(p.cost * p.stock)}</td>
                  <td className="px-4 py-2.5 text-right">
                    <StatusBadge tone={p.stock <= 5 ? "danger" : p.stock <= 20 ? "warn" : "success"}>
                      {p.stock <= 5 ? "Kritik" : p.stock <= 20 ? "Kam" : "Yetarli"}
                    </StatusBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </Page>
  );
}
