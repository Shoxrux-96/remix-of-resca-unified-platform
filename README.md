# RESCA Unified Platform

RESCA — Universal Restaurant + Retail POS Platformasi

Frontendni to'liq qurish uchun 10 Fazali Prompt

Bu hujjatni AI kod yordamchisiga (Claude Code, Cursor, v0, Lovable va h.k.) bo'lim-bo'lim yoki to'liq holda berish mumkin. Har bir faza — alohida sprint sifatida ishlatilishi mumkin.

🎯 UMUMIY KONTEKST (har bir fazadan oldin AI'ga beriladi)

Men RESCA nomli SaaS platforma qураяpман — O'zbekiston bozori uchun 
Universal Business POS (Restaurant + Retail).

Arxitektura:
RESCA
├── Core (Users, Organizations, Branches, Roles, Permissions)
├── POS (Sales, Payments, Returns, Receipts)
├── Products (Products, Categories, Brands, Variants, Barcodes)
├── Inventory (Stock, Purchases, Transfers, Adjustments, Inventarizatsiya)
├── CRM
├── Finance
├── Analytics
├── Restaurant (Tables, Orders, Kitchen, Menu)
└── Retail (Supermarket, Grocery, Clothing, Electronics)

Bitta backend, bitta frontend — biznes turiga qarab (Restaurant / Do'kon /
Supermarket / Kiyim-kechak / Elektronika) interfeys va modullar DINAMIK
yoqiladi/o'chiriladi. Alohida-alohida ilova qilinmaydi.

Texnologik stack: [React / Next.js — kerakli variantni yozing], 
TypeScript, Tailwind CSS, [state: Zustand/Redux Toolkit], 
[data fetching: React Query], componentlar uchun shadcn/ui.
Til: O'zbekcha (asosiy), Ruscha va Inglizcha (i18n tayyor bo'lsin).
Valyuta: so'm (UZS), raqamlar formatlash O'zbekiston standartida.


📍 FAZA 1 — Loyiha poydevori, dizayn tizimi va navigatsiya arxitekturasi

Maqsad: Barcha keyingi fazalar tayanadigan skelet va dizayn tizimini yaratish.

Vazifalar:

Loyiha strukturasi: app/(auth), app/(onboarding), app/(dashboard), components/, modules/{core,pos,products,inventory,crm,finance,analytics,restaurant,retail}

Dizayn tokenlari: ranglar (brand rangi + biznes turiga qarab akцент ranglar: restoran — issiq rang, retail — sovuq rang), tipografiya, spacing, border-radius, soyalar

Global layout: chap sidebar (modulli navigatsiya, biznes turiga qarab dinamik), yuqori header (filial tanlash, qidiruv, bildirishnomalar, profil), asosiy content maydoni

Responsive qoidalar: desktop (kassa/orqa ofis), planshet (kassa terminali uchun alohida optimallashtirilgan rejim), mobil (menejer uchun monitoring)

Umumiy komponentlar kutubxonasi: Button, Input, Select, DataTable (sort/filter/pagination), Modal, Drawer, Toast, Badge, Tabs, EmptyState, LoadingSkeleton, ConfirmDialog

Dark/Light rejim

i18n skeleti (uz/ru/en) — barcha matnlar uchun key-based tuzilma

Natija: Bo'sh, lekin to'liq ishlaydigan layout + Storybook yoki komponent-katalog sahifasi.

📍 FAZA 2 — Autentifikatsiya va Onboarding (biznes turini tanlash)

Sahifalar:

/login — email/telefon + parol, "Eslab qolish", parolni tiklash havolasi

/register — kompaniya nomi, admin ma'lumotlari, OTP tasdiqlash (telefon orqali)

/forgot-password, /reset-password

/onboarding/business-type — kalit sahifa: katta kartochkalar bilan biznes turini tanlash:

🍽️ Restoran / Kafe / Fast-food

🛒 Oziq-ovqat do'koni

🏪 Supermarket

👕 Kiyim-kechak

📱 Elektronika

🏬 Umumiy chakana savdo (aralash)

(Bir nechtasini tanlash mumkin — filiallar turlicha bo'lishi mumkinligini hisobga oling)

/onboarding/organization — tashkilot nomi, INN/STIR, valyuta, soliq stavkasi (QQS), vaqt zonasi

/onboarding/branch — birinchi filial qo'shish (manzil, telefon, ish vaqti)

/onboarding/team — xodimlarni taklif qilish (email/telefon orqali, rolni belgilash)

/onboarding/summary — "Tayyor!" ekrani, tanlangan biznes turiga mos dashboardga yo'naltirish

Muhim mantiq: Tanlangan biznes turi(lari) global state'da saqlanadi va Faza 6-9'dagi barcha modullarning ko'rinishini boshqaradi (feature flags kabi).

📍 FAZA 3 — Core: Dashboard, Organizations, Branches, Roles & Permissions

Sahifalar:

/dashboard — biznes turiga qarab dinamik widget'lar:

Kunlik savdo, o'rtacha chek, top mahsulotlar

Restoran uchun: band stollar %, oshxona kutish vaqti

Retail uchun: kam qolgan mahsulotlar, eng ko'p sotilganlar

/settings/organization — tashkilot profili, rekvizitlar, logotip, soliq sozlamalari

/settings/branches — filiallar ro'yxati (jadval + xarita ko'rinishi), har bir filial uchun qaysi biznes turi/modullar faol ekanini belgilash

/settings/branches/[id] — filial tafsilotlari, ish vaqti, kassalar soni, IP-cheklovlar

/settings/users — xodimlar ro'yxati, holat (faol/bloklangan), filialga biriktirish

/settings/users/[id] — xodim profili, kirish tarixi, faoliyat jurnali

/settings/roles — rollar ro'yxati (Admin, Menejer, Kassir, Ombor mudiri, Oshpaz, Ofitsiant...)

/settings/roles/[id]/permissions — checkbox-matritsa: modul × amal (ko'rish/qo'shish/tahrirlash/o'chirish/eksport)

📍 FAZA 4 — Products: Products, Categories, Brands, Variants, Barcodes

Sahifalar:

/products — mahsulotlar jadvali: rasm, nom, kategoriya, SKU/barkod, narx, qoldiq, holat. Filtrlar: kategoriya, brend, biznes turi bo'yicha (oziq-ovqat/kiyim/elektronika)

/products/new va /products/[id]/edit — dinamik forma:

Umumiy: nom, kategoriya, brend, tavsif, rasm(lar)

Narx: sotish narxi, xarid narxi, chegirma narxi, QQS

Agar "kiyim-kechak" faol bo'lsa — Variant matritsa: Rang × O'lcham, har biriga alohida SKU/barkod/qoldiq

Agar "elektronika" faol bo'lsa — IMEI/Serial raqam ro'yxati, kafolat muddati

Agar "oziq-ovqat" faol bo'lsa — o'lchov birligi (kg/litr/dona), muddati (expiry), partiya/lot raqami, ishlab chiqaruvchi, minimal qoldiq va avtomatik buyurtma chegarasi

Agar "restoran" faol bo'lsa — retsept/ingredientlar bog'lanishi (tayyor taom uchun)

/products/categories — daraxt ko'rinishidagi kategoriya boshqaruvi (drag&drop tartiblash)

/products/brands — brendlar ro'yxati

/products/barcodes — barkod generatsiya va chop etish (A4 shablon, Zebra printer formatida)

/products/bulk-import — Excel/CSV orqali ommaviy yuklash, xatolarni ko'rsatish

📍 FAZA 5 — Inventory: Stock, Purchases, Transfers, Adjustments

Sahifalar:

/inventory/stock — filial bo'yicha qoldiqlar jadvali, kam qolgan/muddati o'tayotgan mahsulotlar uchun ogohlantirish belgilari

/inventory/purchases — kirim hujjatlari ro'yxati (ta'minotchi, sana, summa, holat)

/inventory/purchases/new — yangi kirim: ta'minotchi tanlash → mahsulotlar qo'shish (barkod skanerlash inputi) → miqdor/narx → tasdiqlash

/inventory/transfers — filiallar orasida tovar ko'chirish (yuborilgan/qabul qilingan holat)

/inventory/adjustments — inventarizatsiya/tuzatish hujjatlari (sabab: buzilgan, o'g'irlangan, xato hisob)

/inventory/stocktake — to'liq inventarizatsiya jarayoni: hisoblash varag'i, tizim vs haqiqiy qoldiq taqqoslash, farqlarni tasdiqlash

/inventory/expiry — muddati o'tayotgan mahsulotlar monitoringi (faqat oziq-ovqat moduli faol bo'lsa)

📍 FAZA 6 — POS: Kassa interfeysi (universal yadro)

Bu — eng muhim va eng ko'p ishlatiladigan ekran.

Sahifalar/rejimlar:

/pos — asosiy kassa ekrani (planshet/desktop uchun optimallashtirilgan, katta tugmalar):

Chap: mahsulotlar katalogi (kategoriya tablari, qidiruv, barkod skaner inputi — fokusда doim tayyor)

O'ng: joriy chek (mahsulot, miqdor +/-, narx, chegirma, o'chirish)

Pastda: mijozni tanlash, chek summasi, to'lov turlari tugmalari

/pos/payment modal — Naqd (qaytim kalkulyatori) / Karta / Aralash to'lov / Qarzga sotish (mijoz tanlash majburiy)

/pos/receipt — chek preview va chop etish (termal printer formati 58mm/80mm)

/pos/returns — qaytarish jarayoni: chek raqami bo'yicha qidirish → qaytariladigan mahsulotlarni belgilash → sabab → pul qaytarish/almashtirish

/pos/shifts — kassa smenasi ochish/yopish, kassadagi naqd pulni hisoblash (X-hisobot, Z-hisobot)

/pos/held-orders — vaqtincha to'xtatilgan cheklar ro'yxati (mijoz keyinroq qaytganda)

Muhim: Bu ekran biznes turiga qarab o'zgaradi — pastroqda Faza 7/8'da tafsilotlar.

📍 FAZA 7 — Restaurant moduli sahifalari

(Faqat "Restoran" biznes turi faol bo'lganda ko'rinadi)

/restaurant/tables — zal xaritasi (drag&drop stol joylashuvi, holat rangi: bo'sh/band/rezerv/hisob kutilmoqda)

/restaurant/tables/[id] — stol bo'yicha buyurtma: menyu tanlash, mehmonlar soni, izoh (masalan "achchiqsiz")

/restaurant/orders — barcha faol buyurtmalar ro'yxati (stol/dostavka/olib ketish bo'yicha filtr)

/restaurant/kitchen — Oshxona ekrani (KDS): kelgan buyurtmalar kartochka ko'rinishida, tayyorlash vaqti taймeri, "Tayyor" tugmasi — real vaqtda yangilanadi

/restaurant/menu — menyu boshqaruvi: taomlar, bo'limlar (ichimliklar/salatlar/asosiy taomlar), retsept/ingredient bog'lash (ombordan avtomatik yechish uchun)

/restaurant/reservations — stol bron qilish kalendari

📍 FAZA 8 — Retail moduli sahifalari (Supermarket / Grocery / Clothing / Electronics)

(Tanlangan biznes turlariga qarab tegishli bo'limlar ko'rinadi)

/retail/dashboard — retail'ga xos ko'rsatkichlar: aylanma tezligi, kategoriya bo'yicha sotuv

/retail/clothing/matrix — kiyim uchun rang×o'lcham qoldiq matritsasi vizual jadval ko'rinishida

/retail/electronics/serials — IMEI/serial raqamlar bo'yicha qidiruv va kafolat holati kuzatuvi

/retail/grocery/scale-items — tarozidan sotiladigan mahsulotlar ro'yxati va tarozi integratsiyasi sozlamalari

/retail/reorder — avtomatik qayta buyurtma tavsiyalari (minimal qoldiqqa yetgan mahsulotlar)

/retail/promotions — aksiya/chegirma kampaniyalari (2+1, foiz chegirma, muddatli aksiya)

📍 FAZA 9 — CRM, Finance, Suppliers, Employees

CRM:

/crm/customers — mijozlar ro'yxati, bonus/lоyalty balansi, xarid tarixi

/crm/customers/[id] — mijoz profili, RFM segmentatsiya belgisi, qarzdorlik holati

/crm/loyalty — bonus dasturi sozlamalari (foiz, darajalar)

Finance: 4. /finance/transactions — barcha moliyaviy operatsiyalar (kirim/chiqim) 5. /finance/expenses — xarajatlar (ijara, kommunal, ish haqi) kategoriyalar bo'yicha 6. /finance/debts — mijoz va ta'minotchi qarzlari kuzatuvi 7. /finance/cashbox — kassalar bo'yicha naqd pul holati

Suppliers & Employees: 8. /suppliers — ta'minotchilar ro'yxati, ular bilan hisob-kitob tarixi 9. /employees/payroll — xodimlar ish haqi, smena bo'yicha ishlab topgan foizi (kassirlar uchun) 10. /employees/attendance — davomat/smena vaqtlari

📍 FAZA 10 — Analytics, Reports, Settings finalization, Polish

Analytics:

/analytics/sales — savdo dinamikasi (kun/hafta/oy/yil grafiklari), filial/kassir/mahsulot bo'yicha kesim

/analytics/products — ABC-tahlil (top va zaif mahsulotlar)

/analytics/staff — kassirlar samaradorligi reytingi

/reports/export — barcha hisobotlarni Excel/PDF ga eksport qilish markazi

Yakuniy Settings: 5. /settings/payment-methods — to'lov usullari (naqd, Uzcard/Humo, Click/Payme integratsiyasi) sozlamalari 6. /settings/printers — chek/barkod printerlarini ulash 7. /settings/notifications — bildirishnoma sozlamalari (kam qoldiq, smena yakuni va h.k.) 8. /settings/billing — RESCA'ning o'zi uchun obuna/tarif rejasi sahifasi

Polish bosqichi: 9. Barcha sahifalarda: loading skeleton, xatolik holatlari, bo'sh holat (empty state) dizayni 10. Klaviatura yorliqlari (POS uchun tezkor tugmalar: F2-yangi chek, F4-to'lov va h.k.) 11. Offline rejim uchun UI signal (internet uzilganda POS lokal ishlashi kerak — banner ko'rsatish) 12. To'liq responsive tekshiruv: kassa planshetda, orqa ofis desktopda, monitoring mobilda 13. Performance: katta jadvallar uchun virtualizatsiya (1000+ mahsulot ro'yxati)

✅ Ishlatish tartibi

Har bir fazani AI'ga alohida promt sifatida bering, oldingi fazalarda yaratilgan komponentlar va papka strukturasiga havola qilib:

[UMUMIY KONTEKST blokini qo'shing]

Endi FAZA [N] ni bajaring: [faza nomi]
Oldingi fazalarda yaratilgan komponentlar: Button, DataTable, Modal, Sidebar...
Quyidagi sahifalarni yarating: [ro'yxat]


Bu tartibda ishlasangiz, har bir bosqich avvalgisiga tayanib, izchil va bir xil dizayndagi to'liq frontend hosil bo'ladi.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/1bf24893-4000-4f7b-924c-92483262778a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
