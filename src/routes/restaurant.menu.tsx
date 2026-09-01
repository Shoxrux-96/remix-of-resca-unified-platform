import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHeader, Panel } from "@/components/common/Page";
import { formatSum } from "@/lib/format";
import { PRODUCTS } from "@/lib/mock-data";

export const Route = createFileRoute("/restaurant/menu")({
  head: () => ({
    meta: [
      { title: "Menyu va retseptlar — RESCA" },
      {
        name: "description",
        content: "Taomlar menyusi, tannarx kalkulyatsiyasi va texnologik kartalar.",
      },
      { property: "og:title", content: "RESCA menyu va retseptlar" },
      { property: "og:description", content: "Har bir taom uchun marja va retsept nazorati." },
    ],
  }),
  component: MenuPage,
});

const RECIPE = [
  { name: "Mol go'shti", qty: "180 g", cost: 14400 },
  { name: "Kartoshka", qty: "150 g", cost: 1800 },
  { name: "Piyoz", qty: "60 g", cost: 600 },
  { name: "Ziravorlar", qty: "8 g", cost: 400 },
  { name: "Yog'", qty: "25 ml", cost: 800 },
];

function MenuPage() {
  const dishes = PRODUCTS.filter((p) => p.segment === "dish" || p.segment === "drink");
  const recipeCost = RECIPE.reduce((s, r) => s + r.cost, 0);

  return (
    <Page>
      <PageHeader title="Menyu" subtitle="Taomlar, kategoriyalar va retseptlar" />

      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <Panel title="Menyu pozitsiyalari" hint={`${dishes.length} ta`}>
          <ul className="divide-y divide-border">
            {dishes.map((d) => (
              <li key={d.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{d.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {d.category} · tannarx {formatSum(d.cost)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="tnum font-display text-base font-bold">{formatSum(d.price)}</p>
                  <p className="text-xs text-success">
                    marja {Math.round(((d.price - d.cost) / d.price) * 100)}%
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Retsept: Kazon kabob" hint="1 porsiya">
          <ul className="divide-y divide-border">
            {RECIPE.map((r) => (
              <li key={r.name} className="flex items-center justify-between px-4 py-2.5 text-sm">
                <span>{r.name}</span>
                <span className="text-muted-foreground">{r.qty}</span>
                <span className="tnum font-semibold">{formatSum(r.cost)}</span>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between border-t border-border px-4 py-3">
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Tannarx</span>
            <span className="tnum font-display text-lg font-bold">{formatSum(recipeCost)}</span>
          </div>
        </Panel>
      </div>
    </Page>
  );
}
