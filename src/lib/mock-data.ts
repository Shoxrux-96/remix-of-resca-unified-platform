export type Product = {
  id: string;
  code: string;
  name: string;
  category: string;
  barcode: string;
  price: number;
  cost: number;
  stock: number;
  unit: string;
  brand: string;
  segment: "food" | "drink" | "clothing" | "electronics" | "dish";
};

export const PRODUCTS: Product[] = [
  { id: "p1", code: "012", name: "Kazon kabob", category: "Asosiy taomlar", barcode: "4026612888321", price: 45000, cost: 28000, stock: 86, unit: "porsiya", brand: "Oshxona", segment: "dish" },
  { id: "p2", code: "014", name: "Ko'k choy", category: "Ichimliklar", barcode: "4026612888338", price: 8000, cost: 2200, stock: 240, unit: "choynak", brand: "Oshxona", segment: "drink" },
  { id: "p3", code: "021", name: "Limonli suv 0.5L", category: "Ichimliklar", barcode: "4026612888345", price: 12000, cost: 7000, stock: 120, unit: "dona", brand: "Hydro", segment: "drink" },
  { id: "p4", code: "033", name: "Mastava", category: "Asosiy taomlar", barcode: "4026612888352", price: 24000, cost: 12000, stock: 40, unit: "porsiya", brand: "Oshxona", segment: "dish" },
  { id: "p5", code: "007", name: "Obi non", category: "Non mahsulotlari", barcode: "4026612888369", price: 3000, cost: 1500, stock: 34, unit: "dona", brand: "Novvoy", segment: "food" },
  { id: "p6", code: "048", name: "Achchiq-chuchuk salat", category: "Salatlar", barcode: "4026612888376", price: 16000, cost: 6000, stock: 52, unit: "porsiya", brand: "Oshxona", segment: "dish" },
  { id: "p7", code: "052", name: "Pahlava", category: "Shirinliklar", barcode: "4026612888383", price: 7500, cost: 3400, stock: 3, unit: "dona", brand: "Shirin", segment: "food" },
  { id: "p8", code: "061", name: "Manti (6 dona)", category: "Asosiy taomlar", barcode: "4026612888390", price: 32000, cost: 15000, stock: 21, unit: "porsiya", brand: "Oshxona", segment: "dish" },
  { id: "p9", code: "090", name: "Erkaklar futbolkasi", category: "Kiyim", barcode: "4026612889001", price: 129000, cost: 72000, stock: 64, unit: "dona", brand: "Vesta", segment: "clothing" },
  { id: "p10", code: "091", name: "Smartfon A54 128GB", category: "Elektronika", barcode: "4026612889018", price: 4290000, cost: 3700000, stock: 7, unit: "dona", brand: "Galaxy", segment: "electronics" },
  { id: "p11", code: "092", name: "Guruch (Lazer) 1kg", category: "Oziq-ovqat", barcode: "4026612889025", price: 22000, cost: 17000, stock: 310, unit: "kg", brand: "Dehqon", segment: "food" },
  { id: "p12", code: "093", name: "Sut 1L", category: "Oziq-ovqat", barcode: "4026612889032", price: 13500, cost: 10200, stock: 9, unit: "dona", brand: "Nordic", segment: "food" },
];

export type Receipt = {
  id: string;
  cashier: string;
  payment: "Naqd" | "Karta" | "Aralash";
  total: number;
  status: "done" | "pending" | "returned";
  time: string;
};

export const RECEIPTS: Receipt[] = [
  { id: "#CH-2481", cashier: "Aziza Karimova", payment: "Naqd", total: 142300, status: "done", time: "14:12" },
  { id: "#CH-2480", cashier: "Dilnoza Rahimova", payment: "Karta", total: 18750, status: "done", time: "13:58" },
  { id: "#CH-2479", cashier: "Aziza Karimova", payment: "Aralash", total: 264200, status: "pending", time: "13:41" },
  { id: "#CH-2478", cashier: "Bekzod Tursunov", payment: "Naqd", total: 9900, status: "done", time: "13:22" },
  { id: "#CH-2477", cashier: "Bekzod Tursunov", payment: "Karta", total: 78400, status: "returned", time: "12:55" },
  { id: "#CH-2476", cashier: "Dilnoza Rahimova", payment: "Naqd", total: 33600, status: "done", time: "12:31" },
];

export type Table = {
  id: string;
  name: string;
  seats: number;
  state: "free" | "busy" | "reserved" | "bill";
  guests?: number;
  total?: number;
};

export const TABLES: Table[] = [
  { id: "t1", name: "Stol 01", seats: 4, state: "busy", guests: 3, total: 184000 },
  { id: "t2", name: "Stol 02", seats: 2, state: "free" },
  { id: "t3", name: "Stol 03", seats: 6, state: "bill", guests: 5, total: 462000 },
  { id: "t4", name: "Stol 04", seats: 4, state: "reserved" },
  { id: "t5", name: "Stol 05", seats: 4, state: "busy", guests: 4, total: 96000 },
  { id: "t6", name: "Stol 06", seats: 8, state: "free" },
  { id: "t7", name: "Stol 07", seats: 2, state: "busy", guests: 2, total: 52000 },
  { id: "t8", name: "Stol 08", seats: 4, state: "free" },
  { id: "t9", name: "VIP 01", seats: 10, state: "reserved" },
  { id: "t10", name: "VIP 02", seats: 10, state: "busy", guests: 8, total: 1240000 },
  { id: "t11", name: "Terassa 01", seats: 4, state: "free" },
  { id: "t12", name: "Terassa 02", seats: 4, state: "bill", guests: 3, total: 148000 },
];

export type KitchenTicket = {
  id: string;
  table: string;
  minutes: number;
  items: { name: string; qty: number; note?: string }[];
  state: "new" | "cooking" | "ready";
};

export const KITCHEN: KitchenTicket[] = [
  { id: "#K-118", table: "Stol 01", minutes: 3, state: "new", items: [{ name: "Kazon kabob", qty: 2 }, { name: "Achchiq-chuchuk", qty: 1, note: "piyozsiz" }] },
  { id: "#K-117", table: "VIP 02", minutes: 9, state: "cooking", items: [{ name: "Manti", qty: 3 }, { name: "Mastava", qty: 2, note: "achchiqsiz" }] },
  { id: "#K-116", table: "Stol 05", minutes: 14, state: "cooking", items: [{ name: "Kazon kabob", qty: 1 }] },
  { id: "#K-115", table: "Terassa 02", minutes: 18, state: "ready", items: [{ name: "Mastava", qty: 1 }, { name: "Obi non", qty: 2 }] },
];

export type Customer = {
  id: string;
  name: string;
  phone: string;
  bonus: number;
  debt: number;
  orders: number;
  segment: "champion" | "loyal" | "risk" | "new";
};

export const CUSTOMERS: Customer[] = [
  { id: "c1", name: "Jamshid Yo'ldoshev", phone: "+998 90 123 45 67", bonus: 124000, debt: 0, orders: 42, segment: "champion" },
  { id: "c2", name: "Nilufar Sobirova", phone: "+998 93 220 11 08", bonus: 38500, debt: 250000, orders: 17, segment: "loyal" },
  { id: "c3", name: "Otabek Nazarov", phone: "+998 91 774 90 12", bonus: 4200, debt: 0, orders: 3, segment: "new" },
  { id: "c4", name: "Malika Ergasheva", phone: "+998 97 501 33 21", bonus: 61000, debt: 1200000, orders: 28, segment: "risk" },
];

export const SALES_TREND = [
  { day: "Du", sales: 6420000 },
  { day: "Se", sales: 7180000 },
  { day: "Ch", sales: 6890000 },
  { day: "Pa", sales: 8240000 },
  { day: "Ju", sales: 11480000 },
  { day: "Sh", sales: 13920000 },
  { day: "Ya", sales: 12480000 },
];

export type Transaction = {
  id: string;
  date: string;
  type: "kirim" | "chiqim";
  category: string;
  amount: number;
  note: string;
};

export const TRANSACTIONS: Transaction[] = [
  { id: "F-901", date: "2026-08-30", type: "kirim", category: "Savdo tushumi", amount: 12480500, note: "Kunlik kassa yopilishi" },
  { id: "F-900", date: "2026-08-30", type: "chiqim", category: "Ta'minotchi", amount: 4200000, note: "Dehqon Savdo — guruch" },
  { id: "F-899", date: "2026-08-29", type: "chiqim", category: "Ijara", amount: 9000000, note: "Avgust oyi ijarasi" },
  { id: "F-898", date: "2026-08-29", type: "kirim", category: "Savdo tushumi", amount: 10920000, note: "Kunlik kassa yopilishi" },
  { id: "F-897", date: "2026-08-28", type: "chiqim", category: "Ish haqi", amount: 15400000, note: "Avans to'lovi" },
];

export const CLOTHING_MATRIX = {
  colors: ["Qora", "Oq", "Ko'k", "Bej"],
  sizes: ["S", "M", "L", "XL", "XXL"],
  stock: [
    [4, 12, 18, 9, 2],
    [0, 6, 14, 7, 3],
    [8, 15, 11, 0, 1],
    [2, 4, 6, 5, 0],
  ],
};

export const SERIALS = [
  { imei: "356938035643809", product: "Smartfon A54 128GB", sold: "2026-06-14", warranty: "2027-06-14", status: "Kafolatda" },
  { imei: "356938035643810", product: "Smartfon A54 128GB", sold: "2026-02-02", warranty: "2027-02-02", status: "Kafolatda" },
  { imei: "356938035641122", product: "Noutbuk Pro 14", sold: "2024-11-20", warranty: "2025-11-20", status: "Muddati tugagan" },
  { imei: "356938035640031", product: "Quloqchin Air", sold: "—", warranty: "—", status: "Omborda" },
];
