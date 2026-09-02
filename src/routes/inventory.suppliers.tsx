import { createFileRoute } from "@tanstack/react-router";
import { Phone, Plus } from "lucide-react";
import { Page, PageHeader, Panel, StatusBadge } from "@/components/common/Page";
import { StatCard } from "@/components/common/StatCard";
import { formatSum, formatDate } from "@/lib/format";
import { toast } from "sonner";

export const Route = createFileRoute("/inventory/suppliers")({
  head: () => ({
    meta: [
      { title: "Ta'minotchilar — RESCA" },
      {
        name: "description",
        content:
          "Ta'minotchilar bazasi: qarzdorlik, oxirgi yetkazib berish va to'lov muddatlari nazorati.",
      },
      { property: "og:title", content: "RESCA — Ta'minotchilar" },
      { property: "og:description", content: "Qarzdorlik va yetkazib berish nazorati." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SuppliersPage,
});

const SUPPLIERS = [
  { id: "s1", name: "Dehqon Savdo MChJ", phone: "+998 71 200 33 44", category: "Oziq-ovqat", debt: 4200000, lastDelivery: "2026-08-30", terms: 14 },
  { id: "s2", name: "Hydro Drinks", phone: "+998 90 771 22 10", category: "Ichimliklar", debt: 0, lastDelivery: "2026-08-28", terms: 7 },
  { id: "s3", name: "Vesta Textile", phone: "+998 93 404 55 66", category: "Kiyim", debt: 18600000, lastDelivery: "2026-08-19", terms: 30 },
  { id: "s4", name: "TechLine Distribution", phone: "+998 78 150 90 90", category: "Elektronika", debt: 62400000, lastDelivery: "2026-08-12", terms: 45 },
  { id: "s5", name: "Novvoy Baker", phone: "+998 94 300 12 12", category: "Non", debt: 340000, lastDelivery: "2026-09-01", terms: 3 },
];

function SuppliersPage() {
  const totalDebt = SUPPLIERS.reduce((s, x) => s + x.debt, 0);
  const overdue = SUPPLIERS.filter((s) => s.debt > 10000000);

  return (
    <Page>
      <PageHeader
        title="Ta'minotchilar"
        subtitle="Qarzdorlik va yetkazib berish tarixi"
        actions={
          <button
            onClick={() => toast.success("Yangi ta'minotchi qo'shish oynasi tayyorlanmoqda")}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
          >
            <Plus className="size-4" />
            Ta'minotchi
          </button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Umumiy qarz" value={formatSum(totalDebt)} featured />
        <StatCard label="Ta'minotchilar" value={String(SUPPLIERS.length)} />
        <StatCard label="Katta qarzlar" value={String(overdue.length)} meta="10 mln so'mdan ortiq" />
        <StatCard label="Oxirgi kirim" value={formatDate("2026-09-01")} meta="Novvoy Baker" />
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {SUPPLIERS.map((s) => (
          <Panel key={s.id} title={s.name} hint={s.category}>
            <div className="space-y-3 p-4">
              <a
                href={`tel:${s.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
              >
                <Phone className="size-4" />
                {s.phone}
              </a>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Qarzdorlik</span>
                <StatusBadge tone={s.debt === 0 ? "success" : s.debt > 10000000 ? "danger" : "warn"}>
                  {formatSum(s.debt)}
                </StatusBadge>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                <span>Oxirgi yetkazish: {formatDate(s.lastDelivery)}</span>
                <span className="tnum">{s.terms} kun</span>
              </div>
            </div>
          </Panel>
        ))}
      </div>
    </Page>
  );
}
