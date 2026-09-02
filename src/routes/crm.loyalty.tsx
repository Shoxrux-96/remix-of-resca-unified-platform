import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Gift, Send } from "lucide-react";
import { Page, PageHeader, Panel, StatusBadge, FilterChip } from "@/components/common/Page";
import { StatCard } from "@/components/common/StatCard";
import { formatSum } from "@/lib/format";
import { CUSTOMERS } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/crm/loyalty")({
  head: () => ({
    meta: [
      { title: "Sodiqlik dasturi — RESCA" },
      {
        name: "description",
        content:
          "Bonus darajalari, kesh-bek foizlari va mijozlarga SMS aksiya yuborish paneli.",
      },
      { property: "og:title", content: "RESCA — Sodiqlik dasturi" },
      { property: "og:description", content: "Bonus darajalari va aksiya kampaniyalari." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoyaltyPage,
});

const TIERS = [
  { name: "Bronza", from: 0, cashback: 1, color: "neutral" as const, members: 412 },
  { name: "Kumush", from: 2000000, cashback: 3, color: "brand" as const, members: 168 },
  { name: "Oltin", from: 8000000, cashback: 5, color: "warn" as const, members: 54 },
  { name: "Platina", from: 25000000, cashback: 8, color: "success" as const, members: 11 },
];

const SEGMENTS = ["all", "champion", "loyal", "risk", "new"] as const;

function LoyaltyPage() {
  const [segment, setSegment] = useState<string>("all");
  const [message, setMessage] = useState("Bugun barcha taomlarga 15% chegirma! RESCA");

  const list = CUSTOMERS.filter((c) => segment === "all" || c.segment === segment);
  const totalBonus = CUSTOMERS.reduce((s, c) => s + c.bonus, 0);

  return (
    <Page>
      <PageHeader title="Sodiqlik dasturi" subtitle="Bonus darajalari va aksiyalar" />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Faol bonus" value={formatSum(totalBonus)} featured />
        <StatCard label="A'zolar" value="645" meta="4 daraja" />
        <StatCard label="O'rtacha chek" value={formatSum(184000)} delta="▲ 6.2%" />
        <StatCard label="Qaytish darajasi" value="38" unit="%" meta="30 kun ichida" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_360px]">
        <Panel title="Bonus darajalari">
          <ul className="divide-y divide-border">
            {TIERS.map((t) => (
              <li key={t.name} className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="min-w-0">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <Gift className="size-4 text-primary" />
                    {t.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {formatSum(t.from)} dan boshlab · {t.members} a'zo
                  </span>
                </span>
                <StatusBadge tone={t.color}>{t.cashback}% keshbek</StatusBadge>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="SMS aksiya">
          <div className="space-y-3 p-4">
            <div className="flex flex-wrap gap-1.5">
              {SEGMENTS.map((s) => (
                <FilterChip key={s} active={segment === s} onClick={() => setSegment(s)}>
                  {s === "all" ? "Barchasi" : s}
                </FilterChip>
              ))}
            </div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="w-full resize-none rounded-xl bg-card px-3 py-2.5 text-sm ring-1 ring-border outline-none focus:ring-primary"
            />
            <p className="text-xs text-muted-foreground">
              {list.length} ta mijozga yuboriladi · {message.length}/160 belgi
            </p>
            <button
              onClick={() => toast.success(`${list.length} ta mijozga SMS navbatga qo'yildi`)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-3 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              <Send className="size-4" />
              Yuborish
            </button>
          </div>
        </Panel>
      </div>

      <Panel className="mt-4" title="Mijozlar bonusi" hint={`${list.length} ta`}>
        <ul className="divide-y divide-border">
          {list.map((c) => (
            <li key={c.id} className="flex items-center justify-between gap-3 px-4 py-3">
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{c.name}</span>
                <span className="block text-xs text-muted-foreground">
                  {c.phone} · {c.orders} buyurtma
                </span>
              </span>
              <span className="text-right">
                <span className="tnum block text-sm font-semibold text-primary">
                  {formatSum(c.bonus)}
                </span>
                {c.debt > 0 && (
                  <span className="tnum block text-xs text-destructive">
                    qarz {formatSum(c.debt)}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </Panel>
    </Page>
  );
}
