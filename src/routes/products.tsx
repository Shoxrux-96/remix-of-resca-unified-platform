import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Page, PageHeader, Panel, FilterChip, StatusBadge } from "@/components/common/Page";
import { formatSum } from "@/lib/format";
import { PRODUCTS } from "@/lib/mock-data";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Mahsulotlar katalogi — RESCA" },
      {
        name: "description",
        content: "Barcha mahsulotlar, barkodlar, narx va tannarx bo'yicha yagona katalog.",
      },
      { property: "og:title", content: "RESCA mahsulotlar katalogi" },
      { property: "og:description", content: "Narx, tannarx, marja va qoldiqlar bitta jadvalda." },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const cats = ["all", ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];
  const rows = PRODUCTS.filter(
    (p) =>
      (cat === "all" || p.category === cat) &&
      (p.name.toLowerCase().includes(q.toLowerCase()) || p.barcode.includes(q)),
  );

  return (
    <Page>
      <PageHeader
        title="Mahsulotlar"
        subtitle={`${PRODUCTS.length} ta pozitsiya · katalog boshqaruvi`}
        actions={
          <button className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
            Yangi mahsulot
          </button>
        }
      />

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Nom yoki barkod…"
          className="w-full max-w-64 rounded-xl bg-card px-3 py-2 text-sm outline-none ring-1 ring-border"
        />
        {cats.map((c) => (
          <FilterChip key={c} active={cat === c} onClick={() => setCat(c)}>
            {c === "all" ? "Barchasi" : c}
          </FilterChip>
        ))}
      </div>

      <Panel>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="bg-secondary/60 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Kod</th>
                <th className="px-4 py-2.5 font-semibold">Nomi</th>
                <th className="px-4 py-2.5 font-semibold">Barkod</th>
                <th className="px-4 py-2.5 text-right font-semibold">Tannarx</th>
                <th className="px-4 py-2.5 text-right font-semibold">Narx</th>
                <th className="px-4 py-2.5 text-right font-semibold">Marja</th>
                <th className="px-4 py-2.5 text-right font-semibold">Qoldiq</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((p) => (
                <tr key={p.id} className="hover:bg-secondary/40">
                  <td className="tnum px-4 py-2.5 text-muted-foreground">{p.code}</td>
                  <td className="px-4 py-2.5">
                    <p className="font-semibold">{p.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {p.category} · {p.brand}
                    </p>
                  </td>
                  <td className="tnum px-4 py-2.5 text-muted-foreground">{p.barcode}</td>
                  <td className="tnum px-4 py-2.5 text-right">{formatSum(p.cost)}</td>
                  <td className="tnum px-4 py-2.5 text-right font-semibold">{formatSum(p.price)}</td>
                  <td className="tnum px-4 py-2.5 text-right text-success">
                    {Math.round(((p.price - p.cost) / p.price) * 100)}%
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <StatusBadge tone={p.stock <= 5 ? "danger" : p.stock <= 20 ? "warn" : "success"}>
                      {p.stock} {p.unit}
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
