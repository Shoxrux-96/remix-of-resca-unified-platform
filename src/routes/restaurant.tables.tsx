import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Page, PageHeader, FilterChip } from "@/components/common/Page";
import { formatSum } from "@/lib/format";
import { TABLES, type Table } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/restaurant/tables")({
  head: () => ({
    meta: [
      { title: "Stollar xaritasi — RESCA" },
      {
        name: "description",
        content: "Zal xaritasi: bo'sh, band, bron qilingan va hisob so'ralgan stollar holati.",
      },
      { property: "og:title", content: "RESCA stollar xaritasi" },
      { property: "og:description", content: "Restoran zalini real vaqtda boshqaring." },
    ],
  }),
  component: TablesPage,
});

const STATES: Record<Table["state"], { label: string; cls: string }> = {
  free: { label: "Bo'sh", cls: "bg-card text-foreground" },
  busy: { label: "Band", cls: "bg-primary text-primary-foreground" },
  reserved: { label: "Bron", cls: "bg-warn/20 text-warn" },
  bill: { label: "Hisob", cls: "bg-foreground text-background" },
};

function TablesPage() {
  const [filter, setFilter] = useState<"all" | Table["state"]>("all");
  const rows = TABLES.filter((t) => filter === "all" || t.state === filter);

  return (
    <Page>
      <PageHeader
        title="Stollar"
        subtitle={`${TABLES.filter((t) => t.state !== "free").length} ta stol band · ${TABLES.length} ta jami`}
      />

      <div className="mb-4 flex flex-wrap gap-1.5">
        <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
          Barchasi
        </FilterChip>
        {(Object.keys(STATES) as Table["state"][]).map((s) => (
          <FilterChip key={s} active={filter === s} onClick={() => setFilter(s)}>
            {STATES[s].label}
          </FilterChip>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {rows.map((t) => (
          <button
            key={t.id}
            className={cn(
              "flex aspect-square flex-col items-start justify-between rounded-2xl p-4 text-left outline-1 -outline-offset-1 outline-border transition-transform active:scale-[0.98]",
              STATES[t.state].cls,
            )}
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] opacity-70">
              {STATES[t.state].label}
            </span>
            <span className="font-display text-xl font-bold leading-none">{t.name}</span>
            <span className="text-xs opacity-75">
              {t.guests ? `${t.guests}/${t.seats} mehmon` : `${t.seats} o'rin`}
            </span>
            <span className="tnum text-sm font-semibold">{t.total ? formatSum(t.total) : "—"}</span>
          </button>
        ))}
      </div>
    </Page>
  );
}
