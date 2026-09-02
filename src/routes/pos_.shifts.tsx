import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LockKeyhole, Unlock, Printer } from "lucide-react";
import { Page, PageHeader, Panel, StatusBadge } from "@/components/common/Page";
import { StatCard } from "@/components/common/StatCard";
import { formatSum } from "@/lib/format";
import { RECEIPTS } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/pos_/shifts")({
  head: () => ({
    meta: [
      { title: "Kassa smenasi — RESCA" },
      {
        name: "description",
        content:
          "Smenani ochish va yopish, kassadagi naqd pulni sanash, X-hisobot va Z-hisobot chiqarish.",
      },
      { property: "og:title", content: "RESCA — Kassa smenalari" },
      { property: "og:description", content: "X va Z hisobotlar bilan smena boshqaruvi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ShiftsPage,
});

const HISTORY = [
  { id: "SM-104", cashier: "Aziza Karimova", open: "08:02", close: "16:10", cash: 1840000, diff: 0 },
  { id: "SM-103", cashier: "Bekzod Tursunov", open: "16:05", close: "23:58", cash: 2310000, diff: -12000 },
  { id: "SM-102", cashier: "Dilnoza Rahimova", open: "08:00", close: "16:02", cash: 1512000, diff: 5000 },
];

function ShiftsPage() {
  const [open, setOpen] = useState(true);
  const [counted, setCounted] = useState("");

  const cashSales = RECEIPTS.filter((r) => r.payment === "Naqd").reduce((s, r) => s + r.total, 0);
  const cardSales = RECEIPTS.filter((r) => r.payment !== "Naqd").reduce((s, r) => s + r.total, 0);
  const startCash = 500000;
  const expected = startCash + cashSales;
  const diff = counted ? Number(counted.replace(/\D/g, "")) - expected : 0;

  return (
    <Page>
      <PageHeader
        title="Kassa smenasi"
        subtitle={open ? "Joriy smena ochiq · SM-105" : "Smena yopilgan"}
        actions={
          <div className="flex gap-2">
            <button
              onClick={() => toast.success("X-hisobot chop etishga yuborildi")}
              className="inline-flex items-center gap-2 rounded-xl bg-card px-3 py-2 text-sm font-semibold ring-1 ring-border"
            >
              <Printer className="size-4" />
              X-hisobot
            </button>
            <button
              onClick={() => {
                setOpen((v) => !v);
                toast.success(open ? "Smena yopildi · Z-hisobot tayyor" : "Yangi smena ochildi");
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
            >
              {open ? <LockKeyhole className="size-4" /> : <Unlock className="size-4" />}
              {open ? "Smenani yopish" : "Smena ochish"}
            </button>
          </div>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Naqd savdo" value={formatSum(cashSales)} featured />
        <StatCard label="Karta / aralash" value={formatSum(cardSales)} />
        <StatCard label="Boshlang'ich naqd" value={formatSum(startCash)} />
        <StatCard label="Cheklar soni" value={String(RECEIPTS.length)} meta="Joriy smena" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel title="Kassani sanash">
          <div className="space-y-3 p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Tizim bo'yicha kutilgan</span>
              <span className="tnum font-semibold">{formatSum(expected)}</span>
            </div>
            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Haqiqiy sanalgan naqd
              </span>
              <input
                value={counted}
                onChange={(e) => setCounted(e.target.value)}
                inputMode="numeric"
                placeholder="0"
                className="tnum mt-1 w-full rounded-xl bg-card px-3 py-2.5 text-lg font-semibold ring-1 ring-border outline-none focus:ring-primary"
              />
            </label>
            <div className="flex items-center justify-between border-t border-border pt-3 text-sm">
              <span className="text-muted-foreground">Farq</span>
              <StatusBadge tone={diff === 0 ? "success" : diff > 0 ? "warn" : "danger"}>
                {formatSum(diff)}
              </StatusBadge>
            </div>
          </div>
        </Panel>

        <Panel title="Smenalar tarixi" hint="Oxirgi 3 ta">
          <ul className="divide-y divide-border">
            {HISTORY.map((h) => (
              <li key={h.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">
                    {h.id} · {h.cashier}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {h.open} — {h.close}
                  </span>
                </span>
                <span className="text-right">
                  <span className="tnum block text-sm font-semibold">{formatSum(h.cash)}</span>
                  <span className="block text-xs text-muted-foreground">
                    farq {formatSum(h.diff)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </Page>
  );
}
