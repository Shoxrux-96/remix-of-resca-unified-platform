import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { UserPlus } from "lucide-react";
import { Page, PageHeader, Panel, StatusBadge, FilterChip } from "@/components/common/Page";
import { StatCard } from "@/components/common/StatCard";
import { formatSum } from "@/lib/format";
import { toast } from "sonner";

export const Route = createFileRoute("/hr/staff")({
  head: () => ({
    meta: [
      { title: "Xodimlar va smenalar — RESCA" },
      {
        name: "description",
        content:
          "Xodimlar ro'yxati, rollar, ish jadvali va oylik hisob-kitobi bitta oynada boshqariladi.",
      },
      { property: "og:title", content: "RESCA — Xodimlar" },
      { property: "og:description", content: "Rollar, davomat va oylik hisobi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: StaffPage,
});

type Staff = {
  id: string;
  name: string;
  role: "Kassir" | "Ofitsiant" | "Oshpaz" | "Menejer";
  branch: string;
  salary: number;
  shift: string;
  status: "ishda" | "dam" | "ta'til";
  sales: number;
};

const STAFF: Staff[] = [
  { id: "e1", name: "Aziza Karimova", role: "Kassir", branch: "Markaz", salary: 4800000, shift: "08:00 — 16:00", status: "ishda", sales: 18420000 },
  { id: "e2", name: "Bekzod Tursunov", role: "Kassir", branch: "Markaz", salary: 4600000, shift: "16:00 — 00:00", status: "dam", sales: 14260000 },
  { id: "e3", name: "Dilnoza Rahimova", role: "Ofitsiant", branch: "Chilonzor", salary: 3900000, shift: "10:00 — 18:00", status: "ishda", sales: 9120000 },
  { id: "e4", name: "Shuhrat Qodirov", role: "Oshpaz", branch: "Markaz", salary: 6200000, shift: "09:00 — 21:00", status: "ishda", sales: 0 },
  { id: "e5", name: "Nodira Yusupova", role: "Menejer", branch: "Chilonzor", salary: 8500000, shift: "09:00 — 18:00", status: "ta'til", sales: 0 },
];

const ROLES = ["all", "Kassir", "Ofitsiant", "Oshpaz", "Menejer"] as const;

const tone = { ishda: "success", dam: "neutral", "ta'til": "warn" } as const;

function StaffPage() {
  const [role, setRole] = useState<string>("all");
  const list = STAFF.filter((s) => role === "all" || s.role === role);
  const payroll = STAFF.reduce((s, e) => s + e.salary, 0);
  const onShift = STAFF.filter((s) => s.status === "ishda").length;

  return (
    <Page>
      <PageHeader
        title="Xodimlar"
        subtitle="Rollar, ish jadvali va oylik fondi"
        actions={
          <button
            onClick={() => toast.success("Yangi xodim qo'shish oynasi tayyorlanmoqda")}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
          >
            <UserPlus className="size-4" />
            Xodim qo'shish
          </button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Oylik fondi" value={formatSum(payroll)} featured />
        <StatCard label="Jami xodim" value={String(STAFF.length)} meta="2 filial" />
        <StatCard label="Hozir ishda" value={String(onShift)} meta="Joriy smena" />
        <StatCard
          label="Eng yaxshi sotuvchi"
          value="Aziza K."
          meta={formatSum(18420000)}
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {ROLES.map((r) => (
          <FilterChip key={r} active={role === r} onClick={() => setRole(r)}>
            {r === "all" ? "Barchasi" : r}
          </FilterChip>
        ))}
      </div>

      <Panel className="mt-3" title="Xodimlar ro'yxati" hint={`${list.length} ta`}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-[11px] uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-2.5 font-medium">Xodim</th>
                <th className="px-4 py-2.5 font-medium">Rol</th>
                <th className="px-4 py-2.5 font-medium">Filial</th>
                <th className="px-4 py-2.5 font-medium">Smena</th>
                <th className="px-4 py-2.5 text-right font-medium">Oylik</th>
                <th className="px-4 py-2.5 text-right font-medium">Savdo</th>
                <th className="px-4 py-2.5 font-medium">Holat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {list.map((s) => (
                <tr key={s.id}>
                  <td className="px-4 py-3 font-semibold">{s.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{s.role}</td>
                  <td className="px-4 py-3 text-muted-foreground">{s.branch}</td>
                  <td className="tnum px-4 py-3 text-muted-foreground">{s.shift}</td>
                  <td className="tnum px-4 py-3 text-right font-semibold">{formatSum(s.salary)}</td>
                  <td className="tnum px-4 py-3 text-right text-muted-foreground">
                    {s.sales ? formatSum(s.sales) : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge tone={tone[s.status]}>{s.status}</StatusBadge>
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
