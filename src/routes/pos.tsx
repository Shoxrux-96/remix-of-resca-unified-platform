import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Trash2, Plus, Minus, CreditCard, Banknote, Split } from "lucide-react";
import { FilterChip, EmptyState } from "@/components/common/Page";
import { formatSum } from "@/lib/format";
import { PRODUCTS, type Product } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/pos")({
  head: () => ({
    meta: [
      { title: "Kassa (POS) — RESCA" },
      {
        name: "description",
        content: "Tezkor kassa ekrani: barkod qidiruv, savat, chegirma va aralash to'lov.",
      },
      { property: "og:title", content: "RESCA Kassa" },
      { property: "og:description", content: "Restoran va do'kon uchun tezkor kassa ekrani." },
    ],
  }),
  component: PosPage,
});

type Line = { product: Product; qty: number };

function PosPage() {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [lines, setLines] = useState<Line[]>([]);
  const [discount, setDiscount] = useState(0);

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(PRODUCTS.map((p) => p.category)))],
    [],
  );

  const filtered = PRODUCTS.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      (p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.barcode.includes(query) ||
        p.code.includes(query)),
  );

  const add = (product: Product) =>
    setLines((prev) => {
      const found = prev.find((l) => l.product.id === product.id);
      return found
        ? prev.map((l) => (l.product.id === product.id ? { ...l, qty: l.qty + 1 } : l))
        : [...prev, { product, qty: 1 }];
    });

  const step = (id: string, delta: number) =>
    setLines((prev) =>
      prev
        .map((l) => (l.product.id === id ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0),
    );

  const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const total = Math.max(0, subtotal - (subtotal * discount) / 100);

  const pay = (method: string) => {
    if (!lines.length) {
      toast.error("Savat bo'sh");
      return;
    }
    toast.success(`${method} — ${formatSum(total)} qabul qilindi`);
    setLines([]);
    setDiscount(0);
  };

  return (
    <div className="grid min-h-[calc(100vh-3.5rem)] grid-cols-1 lg:grid-cols-[1fr_380px]">
      <section className="min-w-0 border-r border-border p-4 sm:p-5">
        <label className="flex items-center gap-2 rounded-xl bg-card px-3 py-2.5 ring-1 ring-border">
          <Search className="size-4 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`${t("common.barcode")} yoki nom…`}
            className="w-full bg-transparent text-sm outline-none"
          />
        </label>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <FilterChip key={c} active={category === c} onClick={() => setCategory(c)}>
              {c === "all" ? t("common.all") : c}
            </FilterChip>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <button
              key={p.id}
              onClick={() => add(p)}
              className="panel group flex flex-col items-start gap-1 p-3 text-left transition-transform active:scale-[0.98]"
            >
              <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {p.code} · {p.category}
              </span>
              <span className="line-clamp-2 text-sm font-semibold leading-tight">{p.name}</span>
              <span className="tnum mt-auto pt-2 font-display text-base font-bold text-primary">
                {formatSum(p.price)}
              </span>
            </button>
          ))}
        </div>
        {!filtered.length && <EmptyState title={t("common.empty")} hint="Boshqa so'z bilan qidiring" />}
      </section>

      <aside className="flex min-w-0 flex-col bg-card lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)]">
        <header className="flex items-center justify-between border-b border-border px-4 py-3">
          <h2 className="font-display text-sm font-semibold">{t("common.currentCheck")}</h2>
          <button
            onClick={() => setLines([])}
            className="rounded-lg p-1.5 text-muted-foreground hover:text-destructive"
            aria-label="Savatni tozalash"
          >
            <Trash2 className="size-4" />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto">
          {lines.length ? (
            <ul className="divide-y divide-border">
              {lines.map((l) => (
                <li key={l.product.id} className="px-4 py-3">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold leading-tight">{l.product.name}</p>
                    <p className="tnum text-sm font-semibold">
                      {formatSum(l.product.price * l.qty)}
                    </p>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      onClick={() => step(l.product.id, -1)}
                      className="grid size-7 place-items-center rounded-lg bg-secondary"
                      aria-label="Kamaytirish"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="tnum w-8 text-center text-sm font-semibold">{l.qty}</span>
                    <button
                      onClick={() => step(l.product.id, 1)}
                      className="grid size-7 place-items-center rounded-lg bg-secondary"
                      aria-label="Ko'paytirish"
                    >
                      <Plus className="size-3.5" />
                    </button>
                    <span className="ml-auto text-xs text-muted-foreground">
                      {formatSum(l.product.price)} / {l.product.unit}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="Savat bo'sh" hint="Mahsulotni tanlang yoki barkod skanerlang" />
          )}
        </div>

        <footer className="border-t border-border p-4">
          <div className="flex items-center gap-1.5">
            {[0, 5, 10, 15].map((d) => (
              <FilterChip key={d} active={discount === d} onClick={() => setDiscount(d)}>
                {d ? `−${d}%` : "Chegirmasiz"}
              </FilterChip>
            ))}
          </div>
          <div className="mt-3 flex items-end justify-between">
            <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
              {t("common.total")}
            </span>
            <span className="tnum font-display text-3xl font-bold">{formatSum(total)}</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              { label: t("common.cash"), icon: Banknote },
              { label: t("common.card"), icon: CreditCard },
              { label: t("common.mixed"), icon: Split },
            ].map((m, i) => (
              <button
                key={m.label}
                onClick={() => pay(m.label)}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-xl py-3 text-xs font-semibold transition-colors",
                  i === 0
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground hover:bg-accent",
                )}
              >
                <m.icon className="size-4" />
                {m.label}
              </button>
            ))}
          </div>
        </footer>
      </aside>
    </div>
  );
}
