import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Page, PageHeader, Panel, FilterChip } from "@/components/common/Page";
import { StatCard } from "@/components/common/StatCard";
import { formatSum, formatDate } from "@/lib/format";
import { TRANSACTIONS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/finance/transactions")({
  head: () => ({
    meta: [
      { title: "Moliyaviy operatsiyalar — RESCA" },
      {
        name: "description",
        content: "Kirim va chiqim operatsiyalari, kassa oqimi va sof foyda hisobi.",
      },
      { property: "og:title", content: "RESCA moliya bo'limi" },
      { property: "og:description", content: "Kassa oqimini kunlik kesimda nazorat qiling." },
    ],
  }),
  component: FinancePage,
});

function FinancePage() {
  const [type, setType] = useState<"all" | "kirim" | "chiqim">("all");
  const rows = TRANSACTIONS.filter((t) => type === "all" || t.type === type);
  const income = TRANSACTIONS.filter((t) => t.type === "kirim").reduce((s, t) => s + t.amount, 0);
  const expense = TRANSACTIONS.filter((t) => t.type === "chiqim").reduce((s, t) => s + t.amount, 0);

  return (
    <Page>
      <PageHeader title="Moliya" subtitle="Kirim-chiqim operatsiyalari" />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        <StatCard featured label="Kirim" value={(income / 1_000_000).toFixed(1)} unit="mln so'm" />
        <StatCard label="Chiqim" value={(expense / 1_000_000).toFixed(1)} unit="mln so'm" />
        <StatCard
          label="Sof natija"
          value={((income - expense) / 1_000_000).toFixed(1)}
          unit="mln so'm"
        />
      </div>

      <div className="mb-3 mt-4 flex gap-1.5">
        {(["all", "kirim", "chiqim"] as const).map((x) => (
          <FilterChip key={x} active={type === x} onClick={() => setType(x)}>
            {x === "all" ? "Barchasi" : x === "kirim" ? "Kirim" : "Chiqim"}
          </FilterChip>
        ))}
      </div>

      <Panel>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-secondary/60 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 font-semibold">ID</th>
                <th className="px-4 py-2.5 font-semibold">Sana</th>
                <th className="px-4 py-2.5 font-semibold">Kategoriya</th>
                <th className="px-4 py-2.5 font-semibold">Izoh</th>
                <th className="px-4 py-2.5 text-right font-semibold">Summa</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((t) => (
                <tr key={t.id} className="hover:bg-secondary/40">
                  <td className="tnum px-4 py-2.5 text-muted-foreground">{t.id}</td>
                  <td className="tnum px-4 py-2.5">{formatDate(t.date)}</td>
                  <td className="px-4 py-2.5 font-semibold">{t.category}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{t.note}</td>
                  <td
                    className={cn(
                      "tnum px-4 py-2.5 text-right font-semibold",
                      t.type === "kirim" ? "text-success" : "text-destructive",
                    )}
                  >
                    {t.type === "kirim" ? "+" : "−"}
                    {formatSum(t.amount)}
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
