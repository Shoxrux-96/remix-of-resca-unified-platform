import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHeader, Panel } from "@/components/common/Page";
import { CLOTHING_MATRIX } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/retail/matrix")({
  head: () => ({
    meta: [
      { title: "Rang × o'lcham matritsasi — RESCA" },
      {
        name: "description",
        content: "Kiyim-kechak variantlari uchun rang va o'lcham kesimidagi qoldiq matritsasi.",
      },
      { property: "og:title", content: "RESCA variant matritsasi" },
      { property: "og:description", content: "Rang va o'lcham bo'yicha qoldiqlarni bir ekranda ko'ring." },
    ],
  }),
  component: MatrixPage,
});

function MatrixPage() {
  const { colors, sizes, stock } = CLOTHING_MATRIX;
  const total = stock.flat().reduce((s, n) => s + n, 0);

  return (
    <Page>
      <PageHeader
        title="Rang × o'lcham"
        subtitle={`Erkaklar futbolkasi · jami ${total} dona`}
      />

      <Panel title="Variant matritsasi" hint="qoldiq">
        <div className="overflow-x-auto p-4">
          <table className="w-full min-w-[520px] border-separate border-spacing-1 text-sm">
            <thead>
              <tr>
                <th className="w-28 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
                  Rang
                </th>
                {sizes.map((s) => (
                  <th key={s} className="text-xs font-semibold text-muted-foreground">
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {colors.map((c, i) => (
                <tr key={c}>
                  <th className="text-left text-sm font-semibold">{c}</th>
                  {sizes.map((s, j) => {
                    const n = stock[i]?.[j] ?? 0;
                    return (
                      <td key={s}>
                        <div
                          className={cn(
                            "tnum grid h-12 place-items-center rounded-xl text-sm font-bold",
                            n === 0
                              ? "bg-destructive/10 text-destructive"
                              : n < 5
                                ? "bg-warn/15 text-warn"
                                : "bg-primary/12 text-primary",
                          )}
                        >
                          {n}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </Page>
  );
}
