import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHeader, Panel, StatusBadge } from "@/components/common/Page";
import { StatCard } from "@/components/common/StatCard";
import { formatSum } from "@/lib/format";
import { PRODUCTS, RECEIPTS } from "@/lib/mock-data";

export const Route = createFileRoute("/retail/dashboard")({
  head: () => ({
    meta: [
      { title: "Chakana savdo paneli — RESCA" },
      {
        name: "description",
        content: "Do'kon ko'rsatkichlari: konversiya, o'rtacha savat, aylanma va qaytarishlar.",
      },
      { property: "og:title", content: "RESCA chakana savdo paneli" },
      { property: "og:description", content: "Do'kon savdosini kunlik kesimda kuzating." },
    ],
  }),
  component: RetailDashboard,
});

function RetailDashboard() {
  const returns = RECEIPTS.filter((r) => r.status === "returned");
  const top = [...PRODUCTS].sort((a, b) => b.price * 1 - a.price * 1).slice(0, 5);

  return (
    <Page>
      <PageHeader title="Retail panel" subtitle="Chakana savdo bo'yicha kunlik ko'rsatkichlar" />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard featured label="Kunlik tushum" value="8.4" unit="mln so'm" delta="▲ 6.1%" />
        <StatCard label="Cheklar" value="212" meta="bugun" />
        <StatCard label="O'rtacha savat" value="39 600" unit="so'm" />
        <StatCard label="Qaytarishlar" value={String(returns.length)} meta="bugun" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel title="Eng qimmat pozitsiyalar" hint="top 5">
          <ul className="divide-y divide-border">
            {top.map((p) => (
              <li key={p.id} className="flex items-center justify-between px-4 py-2.5">
                <span className="truncate text-sm">{p.name}</span>
                <span className="tnum text-sm font-semibold">{formatSum(p.price)}</span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Cheklar oqimi" hint="so'nggi">
          <ul className="divide-y divide-border">
            {RECEIPTS.map((r) => (
              <li key={r.id} className="flex items-center justify-between px-4 py-2.5">
                <div>
                  <p className="text-sm font-semibold">{r.id}</p>
                  <p className="text-xs text-muted-foreground">
                    {r.payment} · {r.time}
                  </p>
                </div>
                <StatusBadge
                  tone={r.status === "done" ? "success" : r.status === "pending" ? "warn" : "danger"}
                >
                  {r.status === "done" ? "Yopilgan" : r.status === "pending" ? "Ochiq" : "Qaytarilgan"}
                </StatusBadge>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </Page>
  );
}
