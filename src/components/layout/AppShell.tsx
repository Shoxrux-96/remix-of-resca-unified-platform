import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  LayoutDashboard,
  ScanLine,
  Package,
  Boxes,
  UtensilsCrossed,
  ShoppingBag,
  Users,
  Wallet,
  BarChart3,
  Settings,
  Search,
  Bell,
  Moon,
  Sun,
  Menu,
  X,
  ChefHat,
  Table2,
  Layers,
  Undo2,
  Clock,
  Truck,
  Handshake,
  BadgePercent,
  IdCard,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useApp, BRANCHES } from "@/lib/business";
import { useI18n, type Locale } from "@/lib/i18n";

type NavItem = {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  show?: "restaurant" | "retail";
};

type NavGroup = { title: string; items: NavItem[] };

function useNav(): NavGroup[] {
  const { t } = useI18n();
  const { hasRestaurant, hasRetail } = useApp();

  const groups: NavGroup[] = [
    {
      title: t("nav.core"),
      items: [
        { to: "/", label: t("nav.dashboard"), icon: LayoutDashboard },
        { to: "/pos", label: t("nav.pos"), icon: ScanLine },
        { to: "/pos/returns", label: "Qaytarish", icon: Undo2 },
        { to: "/pos/shifts", label: "Smenalar", icon: Clock },
      ],
    },
    {
      title: "Katalog",
      items: [
        { to: "/products", label: t("nav.products"), icon: Package },
        { to: "/inventory/stock", label: t("nav.stock"), icon: Boxes },
        { to: "/inventory/purchases", label: "Kirim", icon: Truck },
        { to: "/inventory/suppliers", label: "Ta'minotchilar", icon: Handshake },
      ],
    },
  ];

  if (hasRestaurant) {
    groups.push({
      title: t("nav.restaurant"),
      items: [
        { to: "/restaurant/tables", label: t("nav.tables"), icon: Table2 },
        { to: "/restaurant/kitchen", label: t("nav.kitchen"), icon: ChefHat },
        { to: "/restaurant/menu", label: t("nav.menu"), icon: UtensilsCrossed },
      ],
    });
  }

  if (hasRetail) {
    groups.push({
      title: t("nav.retail"),
      items: [
        { to: "/retail/dashboard", label: "Retail panel", icon: ShoppingBag },
        { to: "/retail/matrix", label: "Rang × o'lcham", icon: Layers },
        { to: "/retail/serials", label: "IMEI / Serial", icon: ScanLine },
      ],
    });
  }

  groups.push({
    title: "Biznes",
    items: [
      { to: "/crm/customers", label: t("nav.customers"), icon: Users },
      { to: "/crm/loyalty", label: "Sodiqlik", icon: BadgePercent },
      { to: "/hr/staff", label: "Xodimlar", icon: IdCard },
      { to: "/finance/transactions", label: t("nav.finance"), icon: Wallet },
      { to: "/analytics/sales", label: t("nav.analytics"), icon: BarChart3 },
      { to: "/settings/organization", label: t("nav.settings"), icon: Settings },
    ],
  });

  return groups;
}

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const groups = useNav();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-6">
      {groups.map((group) => (
        <div key={group.title}>
          <p className="px-2.5 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-sidebar-foreground/40">
            {group.title}
          </p>
          <div className="space-y-0.5">
            {group.items.map((item) => {
              const active =
                item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors",
                    active
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "text-sidebar-foreground/65 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                  )}
                >
                  <item.icon className="size-4 shrink-0" strokeWidth={2} />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2.5 px-4 py-4">
      <span className="grid size-9 place-items-center rounded-xl bg-primary font-display text-lg font-bold text-primary-foreground">
        R
      </span>
      <span>
        <span className="block font-display text-lg font-semibold leading-none tracking-tight text-sidebar-foreground">
          RESCA
        </span>
        <span className="block text-[10px] uppercase tracking-[0.18em] text-sidebar-foreground/45">
          Universal POS
        </span>
      </span>
    </Link>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { branch, setBranch, theme, toggleTheme } = useApp();
  const { t, locale, setLocale } = useI18n();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const posMode = pathname.startsWith("/pos");

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col bg-sidebar lg:flex">
        <Brand />
        <SidebarNav />
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="absolute inset-0 bg-foreground/50"
            onClick={() => setOpen(false)}
          />
          <aside className="relative flex h-full w-64 flex-col bg-sidebar">
            <div className="flex items-center justify-between pr-3">
              <Brand />
              <button
                onClick={() => setOpen(false)}
                aria-label="Yopish"
                className="rounded-lg p-2 text-sidebar-foreground/70"
              >
                <X className="size-4" />
              </button>
            </div>
            <SidebarNav onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-14 items-center gap-2 border-b border-border bg-background/90 px-3 backdrop-blur sm:px-5">
          <button
            onClick={() => setOpen(true)}
            aria-label="Menyu"
            className="rounded-lg p-2 text-muted-foreground lg:hidden"
          >
            <Menu className="size-5" />
          </button>

          <div className="hidden items-center gap-1 rounded-xl bg-foreground p-0.5 md:flex">
            <Link
              to="/"
              className={cn(
                "rounded-[9px] px-3 py-1 text-xs font-semibold transition-colors",
                posMode ? "text-background/60" : "bg-primary text-primary-foreground",
              )}
            >
              {t("mode.backoffice")}
            </Link>
            <Link
              to="/pos"
              className={cn(
                "rounded-[9px] px-3 py-1 text-xs font-semibold transition-colors",
                posMode ? "bg-primary text-primary-foreground" : "text-background/60",
              )}
            >
              {t("mode.pos")}
            </Link>
          </div>

          <label className="ml-1 hidden min-w-0 flex-1 items-center gap-2 rounded-xl bg-card px-3 py-1.5 text-sm text-muted-foreground ring-1 ring-border sm:flex sm:max-w-72">
            <Search className="size-4 shrink-0" />
            <input
              placeholder={`${t("common.search")}…`}
              className="w-full bg-transparent outline-none placeholder:text-muted-foreground"
            />
          </label>

          <div className="ml-auto flex items-center gap-1.5">
            <select
              value={branch.id}
              onChange={(e) =>
                setBranch(BRANCHES.find((b) => b.id === e.target.value) ?? branch)
              }
              className="hidden rounded-xl bg-card px-2.5 py-1.5 text-xs font-semibold text-foreground ring-1 ring-border outline-none sm:block"
            >
              {BRANCHES.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>

            <select
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              className="rounded-xl bg-card px-2 py-1.5 text-xs font-semibold uppercase text-foreground ring-1 ring-border outline-none"
            >
              <option value="uz">UZ</option>
              <option value="ru">RU</option>
              <option value="en">EN</option>
            </select>

            <button
              onClick={toggleTheme}
              aria-label="Rejimni almashtirish"
              className="rounded-xl bg-card p-2 text-muted-foreground ring-1 ring-border"
            >
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>

            <button
              aria-label="Bildirishnomalar"
              className="relative rounded-xl bg-card p-2 text-muted-foreground ring-1 ring-border"
            >
              <Bell className="size-4" />
              <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-primary" />
            </button>

            <span className="grid size-9 place-items-center rounded-xl bg-card font-display text-sm font-semibold ring-1 ring-border">
              AK
            </span>
          </div>
        </header>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
