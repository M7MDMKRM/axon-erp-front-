"use client";

import { useState } from "react";
import {
  Search, Printer, FileText, FileSpreadsheet, Copy,
  ChevronLeft, ChevronRight, ArrowLeftRight, CalendarDays,
  History, PackageSearch,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────
interface StockRow {
  id: number;
  sku: string;
  name: string;
  unit: string;
  warehouses: { name: string; qty: number }[];
  totalQty: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
// Warehouses list (dynamic columns)
const WAREHOUSE_COLS = ["المستودع الرئيسي", "تجربة مستودع"];

const STOCK: StockRow[] = [
  {
    id: 1,
    sku: "APC-UPS-1200VA",
    name: "منظم الكهرباء ومخزن طاقة APC 1200VA",
    unit: "حبة",
    warehouses: [{ name: "المستودع الرئيسي", qty: 182.0 }, { name: "تجربة مستودع", qty: 0.0 }],
    totalQty: 103.0,
  },
  {
    id: 2,
    sku: "CABLE-CAT6-300M",
    name: "لفة كابل شبكة CAT6 نحاس نقي 300م",
    unit: "لفة",
    warehouses: [{ name: "المستودع الرئيسي", qty: 267.0 }, { name: "تجربة مستودع", qty: 0.0 }],
    totalQty: 267.0,
  },
  {
    id: 3,
    sku: "CIS-CBS110-24T",
    name: "سويتش سيسكو 24 منفذ جيجابت",
    unit: "حبة",
    warehouses: [{ name: "المستودع الرئيسي", qty: 140.0 }, { name: "تجربة مستودع", qty: 0.0 }],
    totalQty: 140.0,
  },
  {
    id: 4,
    sku: "DH-ANCAM-2MP",
    name: "كاميرا داهوا أنالوج بدقة 2 ميجابكسل",
    unit: "حبة",
    warehouses: [{ name: "المستودع الرئيسي", qty: 201.0 }, { name: "تجربة مستودع", qty: 0.0 }],
    totalQty: 201.0,
  },
  {
    id: 5,
    sku: "HK-IPCAM-4MP",
    name: "كاميرا هكفيجن IP بدقة 4 ميجابكسل",
    unit: "حبة",
    warehouses: [{ name: "المستودع الرئيسي", qty: 35.0 }, { name: "تجربة مستودع", qty: 0.0 }],
    totalQty: 35.0,
  },
  {
    id: 6,
    sku: "TPL-ARCHER-AX23",
    name: "راوتر تي بي لينك Archer AX23 WiFi 6",
    unit: "حبة",
    warehouses: [{ name: "المستودع الرئيسي", qty: 51.0 }, { name: "تجربة مستودع", qty: 0.0 }],
    totalQty: 51.0,
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (n: number) => n.toLocaleString("ar-EG", { minimumFractionDigits: 1 });

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function StockPage() {
  const [search, setSearch]     = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo]     = useState("");
  const [perPage, setPerPage]   = useState("10");

  /* ── Filter ── */
  const filtered = STOCK.filter(s => {
    const q = search.toLowerCase();
    return (
      q === "" ||
      s.sku.toLowerCase().includes(q) ||
      s.name.includes(search)
    );
  });

  return (
    <div
      className="space-y-6 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500"
      dir="rtl"
    >
      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-foreground">أرصدة المخازن</h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            عرض رصيد كل منتج في كل مستودع مع إمكانية تسوية يدوية وجرد تسوية جرد للكميات
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Date filter bar */}
          <div className="flex items-center bg-bg3 border border-border rounded-xl p-1.5 px-4 text-sm font-semibold shadow-inner gap-2">
            <CalendarDays size={15} className="text-muted-foreground" />
            <span className="text-muted-foreground">الفترة:</span>
            <span className="text-primary cursor-pointer hover:underline font-bold">تصفية سريعة</span>
            <span className="text-border">|</span>
            <input
              type="date"
              value={dateFrom}
              onChange={e => setDateFrom(e.target.value)}
              className="bg-transparent text-xs font-bold text-foreground focus:outline-none w-28"
            />
            <ArrowLeftRight size={13} className="text-muted-foreground" />
            <input
              type="date"
              value={dateTo}
              onChange={e => setDateTo(e.target.value)}
              className="bg-transparent text-xs font-bold text-foreground focus:outline-none w-28"
            />
          </div>

          {/* Branches button */}
          <button className="flex items-center gap-2 bg-primary hover:bg-red-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
            كافة الفروع والمستودعات
          </button>
        </div>
      </div>

      {/* ── Table Card ──────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">

        {/* Export & Search Toolbar */}
        <div className="px-5 py-3 border-b border-border flex justify-between items-center bg-bg3/20 flex-wrap gap-3">

          {/* Export buttons */}
          <div className="flex gap-2 flex-wrap">
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-bold text-muted-foreground hover:bg-bg3 transition-colors">
              <Printer size={13} /> طباعة
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/30 text-xs font-bold text-red-500 hover:bg-red-500/10 transition-colors">
              <FileText size={13} /> PDF
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-500/30 text-xs font-bold text-emerald-500 hover:bg-emerald-500/10 transition-colors">
              <FileSpreadsheet size={13} /> Excel
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-bold text-muted-foreground hover:bg-bg3 transition-colors">
              <Copy size={13} /> سحب
            </button>
          </div>

          {/* Search + Per-page */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative">
              <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="البحث السريع..."
                className="bg-bg3/50 border border-border rounded-xl py-2 pl-4 pr-9 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-right w-44 transition-shadow"
              />
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
              <span>عرض</span>
              <select
                value={perPage}
                onChange={e => setPerPage(e.target.value)}
                className="bg-bg3/50 border border-border rounded-lg px-2 py-1.5 text-xs font-bold text-foreground focus:outline-none"
              >
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
              </select>
              <span>سجلات</span>
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-sm text-right">
            <thead className="bg-bg3/50 border-b border-border">
              <tr>
                {/* Fixed columns */}
                <th className="px-5 py-3.5 text-[11px] font-black text-muted-foreground uppercase tracking-wider whitespace-nowrap">
                  رمز SKU
                </th>
                <th className="px-5 py-3.5 text-[11px] font-black text-muted-foreground uppercase tracking-wider">
                  اسم الصنف
                </th>

                {/* Dynamic warehouse columns */}
                {WAREHOUSE_COLS.map(wh => (
                  <th
                    key={wh}
                    className="px-5 py-3.5 text-[11px] font-black text-muted-foreground uppercase tracking-wider whitespace-nowrap text-center"
                  >
                    {wh}
                  </th>
                ))}

                {/* Total */}
                <th className="px-5 py-3.5 text-[11px] font-black text-muted-foreground uppercase tracking-wider whitespace-nowrap text-center">
                  إجمالي الرصيد
                </th>

                {/* Actions */}
                <th className="px-5 py-3.5 text-[11px] font-black text-muted-foreground uppercase tracking-wider text-center">
                  العمليات
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={3 + WAREHOUSE_COLS.length + 1} className="px-4 py-14 text-center">
                    <div className="flex flex-col items-center gap-3 text-muted-foreground">
                      <PackageSearch size={38} className="opacity-20" />
                      <p className="text-sm font-semibold">لا توجد بيانات متاحة في هذا الجدول</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map(row => (
                  <tr key={row.id} className="hover:bg-bg3/30 transition-colors group">

                    {/* SKU */}
                    <td className="px-5 py-4 font-mono text-xs font-black text-primary whitespace-nowrap">
                      {row.sku}
                    </td>

                    {/* Name */}
                    <td className="px-5 py-4 max-w-[220px]">
                      <p className="font-bold text-foreground truncate" title={row.name}>
                        {row.name}
                      </p>
                    </td>

                    {/* Per-Warehouse qty columns */}
                    {WAREHOUSE_COLS.map(whName => {
                      const whData = row.warehouses.find(w => w.name === whName);
                      const qty = whData?.qty ?? 0;
                      const isPositive = qty > 0;
                      return (
                        <td key={whName} className="px-5 py-4 text-center">
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-black px-2.5 py-1 rounded-lg border ${
                              isPositive
                                ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/25"
                                : "bg-red-500/10 text-red-500 border-red-500/25"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                isPositive ? "bg-emerald-400" : "bg-red-400"
                              }`}
                            />
                            {fmt(qty)}
                          </span>
                        </td>
                      );
                    })}

                    {/* Total Qty */}
                    <td className="px-5 py-4 text-center">
                      <span className="inline-block text-xs font-black text-foreground bg-bg3 border border-border px-2.5 py-1 rounded-lg">
                        {fmt(row.totalQty)} {row.unit}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4 text-center">
                      <div className="flex items-center justify-center gap-1.5 opacity-70 group-hover:opacity-100 transition-opacity">
                        <button
                          className="w-7 h-7 rounded-lg bg-bg3 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-colors text-muted-foreground"
                          title="سجل الحركات"
                        >
                          <History size={13} />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-border flex items-center justify-between text-xs font-bold text-muted-foreground bg-bg3/10">
          <span>
            عرض من 1 إلى {filtered.length} من أصل {STOCK.length} سجل
          </span>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors">
              الأول
            </button>
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors">
              <ChevronRight size={13} />
            </button>
            <button className="px-3 py-1.5 rounded-lg bg-primary text-white shadow-sm shadow-primary/30 font-black">
              1
            </button>
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors">
              <ChevronLeft size={13} />
            </button>
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors">
              الأخير
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
