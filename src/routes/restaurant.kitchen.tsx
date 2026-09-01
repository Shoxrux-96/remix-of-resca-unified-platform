import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHeader, StatusBadge } from "@/components/common/Page";
import { KITCHEN, type KitchenTicket } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/restaurant/kitchen")({
  head: () => ({
    meta: [
      { title: "Oshxona ekrani (KDS) — RESCA" },
      {
        name: "description",
        content: "Oshxona buyurtmalari ekrani: yangi, tayyorlanmoqda va tayyor tiketlar.",
      },
      { property: "og:title", content: "RESCA oshxona ekrani" },
      { property: "og:description", content: "Buyurtma vaqti va holatini oshpazlar uchun ko'rsatuvchi KDS." },
    ],
  }),
  component: KitchenPage,
});

const COLS: { state: KitchenTicket["state"]; title: string }[] = [
  { state: "new", title: "Yangi" },
  { state: "cooking", title: "Tayyorlanmoqda" },
  { state: "ready", title: "Tayyor" },
];

function KitchenPage() {
  return (
    <Page>
      <PageHeader title="Oshxona ekrani" subtitle="Buyurtmalarni holat bo'yicha kuzating" />

      <div className="grid gap-4 md:grid-cols-3">
        {COLS.map((col) => {
          const items = KITCHEN.filter((k) => k.state === col.state);
          return (
            <section key={col.state} className="rounded-2xl bg-secondary/50 p-3">
              <header className="flex items-center justify-between px-1 pb-3">
                <h2 className="font-display text-sm font-semibold uppercase tracking-wider">
                  {col.title}
                </h2>
                <span className="tnum rounded-full bg-card px-2 py-0.5 text-xs font-semibold">
                  {items.length}
                </span>
              </header>
              <div className="space-y-2.5">
                {items.map((k) => (
                  <article key={k.id} className="panel p-3">
                    <div className="flex items-center justify-between">
                      <p className="font-display text-sm font-bold">{k.id}</p>
                      <StatusBadge
                        tone={k.minutes > 15 ? "danger" : k.minutes > 8 ? "warn" : "success"}
                      >
                        {k.minutes} daq
                      </StatusBadge>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">{k.table}</p>
                    <ul className="mt-2 space-y-1">
                      {k.items.map((it) => (
                        <li key={it.name} className="flex items-start gap-2 text-sm">
                          <span className="tnum font-bold text-primary">{it.qty}×</span>
                          <span>
                            {it.name}
                            {it.note && (
                              <em className="block text-xs not-italic text-warn">{it.note}</em>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <button
                      className={cn(
                        "mt-3 w-full rounded-xl py-2 text-xs font-semibold",
                        k.state === "ready"
                          ? "bg-secondary text-muted-foreground"
                          : "bg-primary text-primary-foreground",
                      )}
                    >
                      {k.state === "new"
                        ? "Tayyorlashni boshlash"
                        : k.state === "cooking"
                          ? "Tayyor deb belgilash"
                          : "Berildi"}
                    </button>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </Page>
  );
}
