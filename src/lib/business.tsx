import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type BusinessType =
  | "restaurant"
  | "grocery"
  | "supermarket"
  | "clothing"
  | "electronics"
  | "general";

export const BUSINESS_TYPES: {
  id: BusinessType;
  emoji: string;
  title: string;
  desc: string;
}[] = [
  {
    id: "restaurant",
    emoji: "🍽️",
    title: "Restoran / Kafe / Fast-food",
    desc: "Stollar, oshxona ekrani, menyu va retseptlar",
  },
  {
    id: "grocery",
    emoji: "🛒",
    title: "Oziq-ovqat do'koni",
    desc: "Tarozi, muddat (expiry), partiya raqami",
  },
  {
    id: "supermarket",
    emoji: "🏪",
    title: "Supermarket",
    desc: "Ko'p kassa, katta katalog, aksiyalar",
  },
  {
    id: "clothing",
    emoji: "👕",
    title: "Kiyim-kechak",
    desc: "Rang × o'lcham variant matritsasi",
  },
  {
    id: "electronics",
    emoji: "📱",
    title: "Elektronika",
    desc: "IMEI/serial hisobi va kafolat kuzatuvi",
  },
  {
    id: "general",
    emoji: "🏬",
    title: "Umumiy chakana savdo",
    desc: "Aralash assortiment uchun universal rejim",
  },
];

const RETAIL_TYPES: BusinessType[] = [
  "grocery",
  "supermarket",
  "clothing",
  "electronics",
  "general",
];

export type Branch = { id: string; name: string; city: string };

export const BRANCHES: Branch[] = [
  { id: "b1", name: "Toshkent markaz", city: "Toshkent" },
  { id: "b2", name: "Chilonzor filiali", city: "Toshkent" },
  { id: "b3", name: "Samarqand darvoza", city: "Toshkent" },
  { id: "b4", name: "Buxoro filiali", city: "Buxoro" },
];

type AppState = {
  businessTypes: BusinessType[];
  toggleBusinessType: (t: BusinessType) => void;
  setBusinessTypes: (t: BusinessType[]) => void;
  has: (t: BusinessType) => boolean;
  hasRestaurant: boolean;
  hasRetail: boolean;
  branch: Branch;
  setBranch: (b: Branch) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
};

const AppContext = createContext<AppState | null>(null);

const STORAGE_KEY = "resca.business-types";

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [businessTypes, setBusinessTypes] = useState<BusinessType[]>([
    "restaurant",
    "grocery",
  ]);
  const [branch, setBranch] = useState<Branch>(BRANCHES[0]!);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as BusinessType[];
        if (Array.isArray(parsed) && parsed.length) setBusinessTypes(parsed);
      } catch {
        /* ignore */
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(businessTypes));
  }, [businessTypes]);

  const hasRestaurant = businessTypes.includes("restaurant");
  const hasRetail = businessTypes.some((t) => RETAIL_TYPES.includes(t));

  useEffect(() => {
    const root = document.documentElement;
    root.dataset["accent"] = hasRestaurant ? "warm" : "cool";
    root.classList.toggle("dark", theme === "dark");
  }, [hasRestaurant, theme]);

  const toggleBusinessType = useCallback((t: BusinessType) => {
    setBusinessTypes((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t],
    );
  }, []);

  const value = useMemo<AppState>(
    () => ({
      businessTypes,
      toggleBusinessType,
      setBusinessTypes,
      has: (t) => businessTypes.includes(t),
      hasRestaurant,
      hasRetail,
      branch,
      setBranch,
      theme,
      toggleTheme: () => setTheme((p) => (p === "light" ? "dark" : "light")),
    }),
    [businessTypes, toggleBusinessType, hasRestaurant, hasRetail, branch, theme],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppStateProvider");
  return ctx;
}
