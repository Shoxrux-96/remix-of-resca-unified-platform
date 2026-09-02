import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Undo2 } from "lucide-react";
import { Page, PageHeader, Panel, FilterChip, EmptyState, StatusBadge } from "@/components/common/Page";
import { formatSum } from "@/lib/format";
import { RECEIPTS, PRODUCTS } from "@/lib/mock-data";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pos_/returns")({
  head: () => ({
    meta: [
      { title: "Qaytarish — RESCA kassa" },
      {
        name: "description",
        content:
          "Chek raqami bo'yicha qidiring, qaytariladigan mahsulotlarni belgilang va sababni tanlab pulni qaytaring.",
      },
      { property: "og:title", content: "RESCA — Tovarni qaytarish" },
      { property: "og:description", content: "Chek bo'yicha qaytarish va pul qaytarish jarayoni." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ReturnsPage,
});

const REASONS = ["Sifatsiz mahsulot", "Mijoz fikri o'zgardi", "Noto'g'ri mahsulot", "Muddati o'tgan"];

function ReturnsPage() {
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [reason, setReason] = useState(REASONS[0]);

  const receipts = RECEIPTS.filter((r) =>
    r.id.toLowerCase().includes(query.toLowerCase()) ||
    r.cashier.toLowerCase().includes(query.toLowerCase()),
  );

  const active = RECEIPTS.find((r) => r.id === activeId) ?? null;

  const lines = useMemo(() => {
    if (!active) return [];
    const start = RECEIPTS.findIndex((r) => r.id === active.id);
    return PRODUCTS.slice(start, start + 3).map((p, i) => ({
      product: p,
      qty: i + 1,
    }));
  }, [active]);

  const refund = lines
    .filter((l) => checked[l.product.id])
    .reduce((s, l) => s + l.product.price * l.qty, 0);

  const submit = () => {
    if (!refund) {
      toast.error("Qaytariladigan mahsulotni belgilang");
      return;
    }
    toast.success(`${formatSum(refund)} qaytarildi · ${reason}`);
    setChecked({});
    setActiveId(null);
  };

  return (
    <Page>
      <PageHeader
        title="Tovarni qaytarish"
        subtitle="Chek raqami bo'yicha toping va qaytariladigan pozitsiyalarni belgilang"
      />

      <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
        <Panel title="Cheklar" hint={`${receipts.length} ta`}>
          <label className="flex items-center gap-2 border-b border-border px-4 py-2.5">
            <Search className="size-4 text-muted-foreground" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Chek raqami yoki kassir…"
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>
          {receipts.length ? (
            <ul className="max-h-[420px] divide-y divide-border overflow-y-auto">
              {receipts.map((r) => (
                <li key={r.id}>
                  <button
                    onClick={() => {
                      setActiveId(r.id);
                      setChecked({});
                    }}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors",
                      activeId === r.id ? "bg-accent" : "hover:bg-accent/60",
                    )}
                  >
                    <span>
                      <span className="block text-sm font-semibold">{r.id}</span>
                      <span className="block text-xs text-muted-foreground">
                        {r.cashier} · {r.time}
                      </span>
                    </span>
                    <span className="tnum text-sm font-semibold">{formatSum(r.total)}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="Chek topilmadi" hint="Boshqa raqam bilan qidiring" />
          )}
        </Panel>

        <Panel title={active ? `${active.id} tarkibi` : "Chek tanlanmagan"}>
          {active ? (
            <div>
              <div className="flex flex-wrap items-center gap-2 border-b border-border px-4 py-3">
                <StatusBadge tone={active.status === "returned" ? "danger" : "success"}>
                  {active.payment}
                </StatusBadge>
                <span className="text-xs text-muted-foreground">
                  Kassir: {active.cashier} · {active.time}
                </span>
              </div>

              <ul className="divide-y divide-border">
                {lines.map((l) => (
                  <li key={l.product.id} className="flex items-center gap-3 px-4 py-3">
                    <input
                      type="checkbox"
                      checked={!!checked[l.product.id]}
                      onChange={(e) =>
                        setChecked((prev) => ({ ...prev, [l.product.id]: e.target.checked }))
                      }
                      className="size-4 accent-[hsl(var(--primary))]"
                      aria-label={`${l.product.name} ni qaytarish`}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{l.product.name}</span>
                      <span className="block text-xs text-muted-foreground">
                        {l.qty} {l.product.unit} × {formatSum(l.product.price)}
                      </span>
                    </span>
                    <span className="tnum text-sm font-semibold">
                      {formatSum(l.product.price * l.qty)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-border p-4">
                <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  Qaytarish sababi
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {REASONS.map((r) => (
                    <FilterChip key={r} active={reason === r} onClick={() => setReason(r)}>
                      {r}
                    </FilterChip>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="tnum font-display text-2xl font-bold">{formatSum(refund)}</span>
                  <button
                    onClick={submit}
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
                  >
                    <Undo2 className="size-4" />
                    Pulni qaytarish
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <EmptyState title="Chekni tanlang" hint="Chapdagi ro'yxatdan chek raqamini bosing" />
          )}
        </Panel>
      </div>
    </Page>
  );
}
