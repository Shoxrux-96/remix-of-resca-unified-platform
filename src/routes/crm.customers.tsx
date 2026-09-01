import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHeader, Panel, StatusBadge } from "@/components/common/Page";
import { StatCard } from "@/components/common/StatCard";
import { formatSum } from "@/lib/format";
import { CUSTOMERS } from "@/lib/mock-data";

export const Route = createFileRoute("/crm/customers")({
  head: () => ({
    meta: [
      { title: "Mijozlar (CRM) — RESCA" },
      {
        name: "description",
        content: "Mijozlar bazasi, bonus balanslari, qarzdorlik va segmentatsiya.",
      },
      { property: "og:title", content: "RESCA mijozlar bazasi" },
      { property: "og:description", content: "Sodiqlik dasturi va qarzdorlik nazorati." },
    ],
  }),
  component: CustomersPage,
});

const TONE = {
  champion: "success",
  loyal: "brand",
  risk: "danger",
  new: "neutral",
} as const;

const LABEL = {
  champion: "Chempion",
  loyal: "Sodiq",
  risk: "Xavf ostida",
  new: "Yangi",
} as const;

function CustomersPage() {
  const debt = CUSTOMERS.reduce((s, c) => s + c.debt, 0);
  const bonus = CUSTOMERS.reduce((s, c) => s + c.bonus, 0);

  return (
    <Page>
      <PageHeader title="Mijozlar" subtitle="Sodiqlik dasturi va qarzdorlik" />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard featured label="Mijozlar" value={String(CUSTOMERS.length)} meta="bazada" />
        <StatCard label="Bonus balansi" value={formatSum(bonus)} />
        <StatCard label="Umumiy qarz" value={formatSum(debt)} />
        <StatCard label="Takroriy xarid" value="62" unit="%" />
      </div>

      <Panel className="mt-4">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-secondary/60 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Mijoz</th>
                <th className="px-4 py-2.5 font-semibold">Telefon</th>
                <th className="px-4 py-2.5 text-right font-semibold">Buyurtmalar</th>
                <th className="px-4 py-2.5 text-right font-semibold">Bonus</th>
                <th className="px-4 py-2.5 text-right font-semibold">Qarz</th>
                <th className="px-4 py-2.5 text-right font-semibold">Segment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {CUSTOMERS.map((c) => (
                <tr key={c.id} className="hover:bg-secondary/40">
                  <td className="px-4 py-2.5 font-semibold">{c.name}</td>
                  <td className="tnum px-4 py-2.5 text-muted-foreground">{c.phone}</td>
                  <td className="tnum px-4 py-2.5 text-right">{c.orders}</td>
                  <td className="tnum px-4 py-2.5 text-right">{formatSum(c.bonus)}</td>
                  <td className="tnum px-4 py-2.5 text-right text-destructive">
                    {c.debt ? formatSum(c.debt) : "—"}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <StatusBadge tone={TONE[c.segment]}>{LABEL[c.segment]}</StatusBadge>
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
