import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, ScanLine, Trash2 } from "lucide-react";
import { Page, PageHeader, Panel, FilterChip, StatusBadge, EmptyState } from "@/components/common/Page";
import { StatCard } from "@/components/common/StatCard";
import { formatSum } from "@/lib/format";
import { PRODUCTS, type Product } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/inventory/purchases")({
  head: () => ({
    meta: [
      { title: "Kirim hujjatlari — RESCA ombor" },
      {
        name: "description",
        content:
          "Ta'minotchidan kelgan tovarlarni qabul qiling: kirim hujjatlari ro'yxati va barkod orqali yangi kirim.",
      },
      { property: "og:title", content: "RESCA — Kirim hujjatlari" },
      { property: "og:description", content: "Ta'minotchilar bo'yicha kirim va qabul jarayoni." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PurchasesPage,
});

const SUPPLIERS = ["Nestle Uzbekistan", "Agro Trade MChJ", "Fresh Milk LLC", "Baraka Savdo"];

type Doc = {
  id: string;
  supplier: string;
  date: string;
  total: number;
  status: "draft" | "received" | "pending";
};

const DOCS: Doc[] = [
  { id: "KIR-0142", supplier: "Nestle Uzbekistan", date: "02.09.2026", total: 14820000, status: "received" },
  { id: "KIR-0141", supplier: "Agro Trade MChJ", date: "01.09.2026", total: 3260000, status: "pending" },
  { id: "KIR-0140", supplier: "Fresh Milk LLC", date: "31.08.2026", total: 890000, status: "received" },
  { id: "KIR-0139", supplier: "Baraka Savdo", date: "30.08.2026", total: 5410000, status: "draft" },
];

const TONE = {
  received: { tone: "success", label: "Qabul qilindi" },
  pending: { tone: "warn", label: "Yo'lda" },
  draft: { tone: "neutral", label: "Qoralama" },
} as const;

type Line = { product: Product; qty: number; cost: number };

function PurchasesPage() {
  const [filter, setFilter] = useState<"all" | Doc["status"]>("all");
  const [supplier, setSupplier] = useState(SUPPLIERS[0]);
  const [scan, setScan] = useState("");
  const [lines, setLines] = useState<Line[]>([]);

  const docs = DOCS.filter((d) => filter === "all" || d.status === filter);
  const total = lines.reduce((s, l) => s + l.qty * l.cost, 0);

  const addByCode = (value: string) => {
    const code = value.trim();
    if (!code) return;
    const product =
      PRODUCTS.find((p) => p.barcode === code || p.code === code) ??
      PRODUCTS.find((p) => p.name.toLowerCase().includes(code.toLowerCase()));
    if (!product) {
      toast.error("Mahsulot topilmadi");
      return;
    }
    setLines((prev) =>
      prev.some((l) => l.product.id === product.id)
        ? prev.map((l) => (l.product.id === product.id ? { ...l, qty: l.qty + 1 } : l))
        : [...prev, { product, qty: 1, cost: Math.round(product.price * 0.7) }],
    );
    setScan("");
  };

  const patch = (id: string, key: "qty" | "cost", value: number) =>
    setLines((prev) => prev.map((l) => (l.product.id === id ? { ...l, [key]: value } : l)));

  return (
    <Page>
      <PageHeader
        title="Kirim hujjatlari"
        subtitle="Ta'minotchilardan kelgan tovarlarni qabul qilish va omborga kiritish"
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard label="Oylik kirim" value={formatSum(24380000)} featured />
        <StatCard label="Yo'ldagi hujjatlar" value="1" meta="Qabul kutilmoqda" />
        <StatCard label="Ta'minotchilar" value={String(SUPPLIERS.length)} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_400px]">
        <Panel title="Hujjatlar" hint={`${docs.length} ta`}>
          <div className="flex flex-wrap gap-1.5 border-b border-border px-4 py-3">
            <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
              Barchasi
            </FilterChip>
            {(Object.keys(TONE) as Doc["status"][]).map((s) => (
              <FilterChip key={s} active={filter === s} onClick={() => setFilter(s)}>
                {TONE[s].label}
              </FilterChip>
            ))}
          </div>
          {docs.length ? (
            <ul className="divide-y divide-border">
              {docs.map((d) => (
                <li key={d.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{d.id}</span>
                    <span className="block text-xs text-muted-foreground">
                      {d.supplier} · {d.date}
                    </span>
                  </span>
                  <StatusBadge tone={TONE[d.status].tone}>{TONE[d.status].label}</StatusBadge>
                  <span className="tnum w-32 text-right text-sm font-semibold">
                    {formatSum(d.total)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="Hujjat yo'q" hint="Boshqa filtr tanlang" />
          )}
        </Panel>

        <Panel title="Yangi kirim">
          <div className="space-y-3 p-4">
            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Ta'minotchi
              </span>
              <select
                value={supplier}
                onChange={(e) => setSupplier(e.target.value)}
                className="mt-1 w-full rounded-xl bg-card px-3 py-2.5 text-sm font-semibold ring-1 ring-border outline-none"
              >
                {SUPPLIERS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                addByCode(scan);
              }}
              className="flex items-center gap-2 rounded-xl bg-card px-3 py-2.5 ring-1 ring-border"
            >
              <ScanLine className="size-4 text-muted-foreground" />
              <input
                value={scan}
                onChange={(e) => setScan(e.target.value)}
                placeholder="Barkod yoki nom…"
                className="w-full bg-transparent text-sm outline-none"
              />
              <button type="submit" className="rounded-lg bg-secondary p-1.5" aria-label="Qo'shish">
                <Plus className="size-4" />
              </button>
            </form>

            {lines.length ? (
              <ul className="space-y-2">
                {lines.map((l) => (
                  <li key={l.product.id} className="rounded-xl bg-secondary/60 p-3">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold leading-tight">{l.product.name}</p>
                      <button
                        onClick={() =>
                          setLines((prev) => prev.filter((x) => x.product.id !== l.product.id))
                        }
                        className="text-muted-foreground hover:text-destructive"
                        aria-label="O'chirish"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <input
                        value={l.qty}
                        onChange={(e) => patch(l.product.id, "qty", Number(e.target.value) || 0)}
                        inputMode="numeric"
                        className="tnum rounded-lg bg-card px-2 py-1.5 text-sm ring-1 ring-border outline-none"
                        aria-label="Miqdor"
                      />
                      <input
                        value={l.cost}
                        onChange={(e) => patch(l.product.id, "cost", Number(e.target.value) || 0)}
                        inputMode="numeric"
                        className="tnum rounded-lg bg-card px-2 py-1.5 text-sm ring-1 ring-border outline-none"
                        aria-label="Xarid narxi"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState title="Pozitsiya yo'q" hint="Barkod skanerlang yoki nom yozing" />
            )}

            <div className="flex items-center justify-between border-t border-border pt-3">
              <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Jami
              </span>
              <span className="tnum font-display text-2xl font-bold">{formatSum(total)}</span>
            </div>
            <button
              onClick={() => {
                if (!lines.length) {
                  toast.error("Avval mahsulot qo'shing");
                  return;
                }
                toast.success(`${supplier} — kirim tasdiqlandi (${formatSum(total)})`);
                setLines([]);
              }}
              className="w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground"
            >
              Kirimni tasdiqlash
            </button>
          </div>
        </Panel>
      </div>
    </Page>
  );
}
