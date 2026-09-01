import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHeader, Panel } from "@/components/common/Page";
import { BUSINESS_TYPES, BRANCHES, useApp } from "@/lib/business";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/settings/organization")({
  head: () => ({
    meta: [
      { title: "Tashkilot sozlamalari — RESCA" },
      {
        name: "description",
        content: "Biznes turlarini tanlang, filiallarni boshqaring va xodim rollarini sozlang.",
      },
      { property: "og:title", content: "RESCA tashkilot sozlamalari" },
      { property: "og:description", content: "Platformani biznesingiz turiga moslang." },
    ],
  }),
  component: SettingsPage,
});

const STAFF = [
  { name: "Aziza Karimova", role: "Kassir", branch: "Toshkent markaz" },
  { name: "Bekzod Tursunov", role: "Menejer", branch: "Chilonzor filiali" },
  { name: "Dilnoza Rahimova", role: "Kassir", branch: "Toshkent markaz" },
  { name: "Sardor Aliyev", role: "Administrator", branch: "Barcha filiallar" },
];

function SettingsPage() {
  const { businessTypes, toggleBusinessType } = useApp();

  return (
    <Page>
      <PageHeader
        title="Tashkilot"
        subtitle="Biznes turi tanlovi interfeysni avtomatik moslashtiradi"
      />

      <Panel title="Biznes turlari" hint="bir nechtasini tanlash mumkin">
        <div className="grid gap-2.5 p-4 sm:grid-cols-2 lg:grid-cols-3">
          {BUSINESS_TYPES.map((b) => {
            const active = businessTypes.includes(b.id);
            return (
              <button
                key={b.id}
                onClick={() => toggleBusinessType(b.id)}
                className={cn(
                  "rounded-2xl p-4 text-left outline-1 -outline-offset-1 transition-colors",
                  active
                    ? "bg-primary/10 outline-primary"
                    : "bg-card outline-border hover:bg-secondary",
                )}
              >
                <span className="text-2xl">{b.emoji}</span>
                <p className="mt-2 font-display text-sm font-semibold">{b.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{b.desc}</p>
              </button>
            );
          })}
        </div>
      </Panel>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel title="Filiallar" hint={`${BRANCHES.length} ta`}>
          <ul className="divide-y divide-border">
            {BRANCHES.map((b) => (
              <li key={b.id} className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-sm font-semibold">{b.name}</p>
                  <p className="text-xs text-muted-foreground">{b.city}</p>
                </div>
                <span className="text-xs font-semibold text-success">Faol</span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Xodimlar va rollar" hint={`${STAFF.length} ta`}>
          <ul className="divide-y divide-border">
            {STAFF.map((s) => (
              <li key={s.name} className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-sm font-semibold">{s.name}</p>
                  <p className="text-xs text-muted-foreground">{s.branch}</p>
                </div>
                <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold">
                  {s.role}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </Page>
  );
}
