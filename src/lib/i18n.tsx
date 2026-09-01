import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type Locale = "uz" | "ru" | "en";

type Dict = Record<string, string>;

const uz: Dict = {
  "app.name": "RESCA",
  "app.tagline": "Universal POS",
  "mode.backoffice": "Orqa ofis",
  "mode.pos": "Kassa",
  "nav.core": "Boshqaruv",
  "nav.dashboard": "Bosh sahifa",
  "nav.pos": "Kassa",
  "nav.products": "Mahsulotlar",
  "nav.inventory": "Ombor",
  "nav.restaurant": "Restoran",
  "nav.retail": "Chakana savdo",
  "nav.crm": "CRM",
  "nav.finance": "Moliya",
  "nav.analytics": "Analitika",
  "nav.settings": "Sozlamalar",
  "nav.tables": "Stollar",
  "nav.kitchen": "Oshxona",
  "nav.menu": "Menyu",
  "nav.stock": "Qoldiqlar",
  "nav.purchases": "Kirimlar",
  "nav.customers": "Mijozlar",
  "nav.transactions": "Operatsiyalar",
  "nav.sales": "Savdo tahlili",
  "nav.organization": "Tashkilot",
  "nav.branches": "Filiallar",
  "nav.users": "Xodimlar",
  "nav.roles": "Rollar",
  "kpi.dailySales": "Kunlik savdo",
  "kpi.avgCheck": "O'rtacha chek",
  "kpi.topProducts": "Top mahsulotlar",
  "kpi.tables": "Band stollar",
  "kpi.lowStock": "Kam qolgan",
  "common.total": "Jami",
  "common.search": "Qidirish",
  "common.empty": "Ma'lumot yo'q",
  "common.cash": "Naqd",
  "common.card": "Karta",
  "common.mixed": "Aralash",
  "common.currentCheck": "Joriy chek",
  "common.barcode": "Barkod",
  "common.all": "Barchasi",
};

const ru: Dict = {
  ...uz,
  "mode.backoffice": "Бэк-офис",
  "mode.pos": "Касса",
  "nav.core": "Управление",
  "nav.dashboard": "Главная",
  "nav.pos": "Касса",
  "nav.products": "Товары",
  "nav.inventory": "Склад",
  "nav.restaurant": "Ресторан",
  "nav.retail": "Розница",
  "nav.finance": "Финансы",
  "nav.analytics": "Аналитика",
  "nav.settings": "Настройки",
  "nav.tables": "Столы",
  "nav.kitchen": "Кухня",
  "nav.menu": "Меню",
  "nav.stock": "Остатки",
  "nav.purchases": "Приходы",
  "nav.customers": "Клиенты",
  "nav.transactions": "Операции",
  "nav.sales": "Анализ продаж",
  "nav.organization": "Организация",
  "nav.branches": "Филиалы",
  "nav.users": "Сотрудники",
  "nav.roles": "Роли",
  "kpi.dailySales": "Продажи за день",
  "kpi.avgCheck": "Средний чек",
  "kpi.topProducts": "Топ товаров",
  "kpi.tables": "Занятые столы",
  "kpi.lowStock": "Мало на складе",
  "common.total": "Итого",
  "common.search": "Поиск",
  "common.empty": "Нет данных",
  "common.cash": "Наличные",
  "common.card": "Карта",
  "common.mixed": "Смешанно",
  "common.currentCheck": "Текущий чек",
  "common.barcode": "Штрих-код",
  "common.all": "Все",
};

const en: Dict = {
  ...uz,
  "mode.backoffice": "Back office",
  "mode.pos": "Register",
  "nav.core": "Management",
  "nav.dashboard": "Dashboard",
  "nav.pos": "Register",
  "nav.products": "Products",
  "nav.inventory": "Inventory",
  "nav.restaurant": "Restaurant",
  "nav.retail": "Retail",
  "nav.finance": "Finance",
  "nav.analytics": "Analytics",
  "nav.settings": "Settings",
  "nav.tables": "Tables",
  "nav.kitchen": "Kitchen",
  "nav.menu": "Menu",
  "nav.stock": "Stock",
  "nav.purchases": "Purchases",
  "nav.customers": "Customers",
  "nav.transactions": "Transactions",
  "nav.sales": "Sales analysis",
  "nav.organization": "Organization",
  "nav.branches": "Branches",
  "nav.users": "Employees",
  "nav.roles": "Roles",
  "kpi.dailySales": "Daily sales",
  "kpi.avgCheck": "Average check",
  "kpi.topProducts": "Top products",
  "kpi.tables": "Occupied tables",
  "kpi.lowStock": "Low stock",
  "common.total": "Total",
  "common.search": "Search",
  "common.empty": "No data",
  "common.cash": "Cash",
  "common.card": "Card",
  "common.mixed": "Split",
  "common.currentCheck": "Current check",
  "common.barcode": "Barcode",
  "common.all": "All",
};

const dictionaries: Record<Locale, Dict> = { uz, ru, en };

type I18nValue = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("uz");
  const value = useMemo<I18nValue>(
    () => ({
      locale,
      setLocale,
      t: (key: string) => dictionaries[locale][key] ?? key,
    }),
    [locale],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
