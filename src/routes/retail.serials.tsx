import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHeader, Panel, StatusBadge } from "@/components/common/Page";
import { SERIALS } from "@/lib/mock-data";

export const Route = createFileRoute("/retail/serials")({
  head: () => ({
    meta: [
      { title: "IMEI / Serial hisobi — RESCA" },
      {
        name: "description",
        content: "Elektronika uchun IMEI va serial raqamlar hisobi hamda kafolat muddati nazorati.",
      },
      { property: "og:title", content: "RESCA IMEI va kafolat hisobi" },
      { property: "og:description", content: "Har bir qurilmani serial raqami bo'yicha kuzating." },
    ],
  }),
  component: SerialsPage,
});

function SerialsPage() {
  return (
    <Page>
      <PageHeader title="IMEI / Serial" subtitle="Qurilmalar va kafolat kuzatuvi" />
      <Panel>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-secondary/60 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 font-semibold">IMEI</th>
                <th className="px-4 py-2.5 font-semibold">Mahsulot</th>
                <th className="px-4 py-2.5 font-semibold">Sotilgan</th>
                <th className="px-4 py-2.5 font-semibold">Kafolat tugashi</th>
                <th className="px-4 py-2.5 text-right font-semibold">Holat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {SERIALS.map((s) => (
                <tr key={s.imei} className="hover:bg-secondary/40">
                  <td className="tnum px-4 py-2.5 font-semibold">{s.imei}</td>
                  <td className="px-4 py-2.5">{s.product}</td>
                  <td className="tnum px-4 py-2.5 text-muted-foreground">{s.sold}</td>
                  <td className="tnum px-4 py-2.5 text-muted-foreground">{s.warranty}</td>
                  <td className="px-4 py-2.5 text-right">
                    <StatusBadge
                      tone={
                        s.status === "Kafolatda"
                          ? "success"
                          : s.status === "Omborda"
                            ? "brand"
                            : "danger"
                      }
                    >
                      {s.status}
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
