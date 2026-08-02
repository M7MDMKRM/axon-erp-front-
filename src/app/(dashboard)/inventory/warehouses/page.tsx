"use client";

import { useState } from "react";
import {
  Plus, Search, Printer, FileText, FileSpreadsheet, Copy,
  Warehouse, CheckCircle2, Package,
  Edit, Trash2, Eye,
  ChevronLeft, ChevronRight, ArrowLeftRight, CalendarDays,
} from "lucide-react";

// ─── Types ──────────────────────────────────────────────────────────────────
interface WarehouseRow {
  id: number;
  name: string;
  location: string;
  manager: string;
  department: string;
  totalItems: number;
  totalValue: number;
  status: "نشط" | "غير نشط";
}

// ─── Mock Data ───────────────────────────────────────────────────────────────
const WAREHOUSES: WarehouseRow[] = [
  {
    id: 1,
    name: "المستودع الرئيسي",
    location: "القاهرة الرئيسي",
    manager: "القسم العام",
    department: "القسم العام",
    totalItems: 5,
    totalValue: 797.0,
    status: "نشط",
  },
  {
    id: 2,
    name: "تجربة مستودع",
    location: "القاهرة",
    manager: "القسم العام",
    department: "القسم العام",
    totalItems: 0,
    totalValue: 0.0,
    status: "نشط",
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const fmt = (n: number) =>
  n.toLocaleString("ar-EG", { minimumFractionDigits: 1 });

// ─── Stat Card ───────────────────────────────────────────────────────────────
function StatCard({
  title,
  value,
  icon: Icon,
  iconBg,
  iconColor,
}: {
  title: string;
  value: string | number;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
}) {
  return (
    <div className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group relative overflow-hidden">
      <div className="text-right flex-1">
        <p className="text-sm font-bold text-muted-foreground">{title}</p>
        <p className="text-2xl font-black text-foreground mt-2">{value}</p>
      </div>
      <div className={`p-4 rounded-xl ${iconBg} group-hover:scale-110 transition-transform shrink-0`}>
        <Icon size={24} strokeWidth={2.5} className={iconColor} />
      </div>
      {/* Decorative edge line */}
      <div className={`absolute top-0 right-0 h-full w-1 bg-transparent transition-colors ${iconColor.includes('red') ? 'group-hover:bg-red-500' : iconColor.includes('green') || iconColor.includes('emerald') ? 'group-hover:bg-emerald-500' : iconColor.includes('amber') || iconColor.includes('yellow') ? 'group-hover:bg-amber-500' : 'group-hover:bg-primary'}`}></div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function WarehousesPage() {
  const [search, setSearch]     = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo]     = useState("");
  const [perPage, setPerPage]   = useState("10");

  /* ── Stats ── */
  const totalWarehouses  = WAREHOUSES.length;
  const activeWarehouses = WAREHOUSES.filter(w => w.status === "نشط").length;
  const totalStock       = WAREHOUSES.reduce((s, w) => s + w.totalValue, 0);

  /* ── Filter ── */
  const filtered = WAREHOUSES.filter(w => {
    const q = search.toLowerCase();
    return (
      q === "" ||
      w.name.includes(search) ||
      w.location.includes(search) ||
      w.manager.includes(search)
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
          <h1 className="text-2xl font-black text-foreground">إدارة المستودعات</h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            عرض وإدارة المخازن والمستودعات، وتتبع الأرصدة، وتوزيع الأصناف عبر المواقع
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
              placeholder="من تاريخ"
            />
            <ArrowLeftRight size={13} className="text-muted-foreground" />
            <input
              type="date"
              value={dateTo}
              onChange={e => setDateTo(e.target.value)}
              className="bg-transparent text-xs font-bold text-foreground focus:outline-none w-28"
              placeholder="إلى تاريخ"
            />
          </div>

          {/* Add button */}
          <button className="flex items-center gap-2 bg-primary hover:bg-red-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
            <Plus size={16} strokeWidth={3} />
            إضافة مستودع جديد
          </button>
        </div>
      </div>

      {/* ── Stat Cards ──────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <StatCard
          title="إجمالي المستودعات"
          value={totalWarehouses}
          icon={Warehouse}
          iconBg="bg-primary/10"
          iconColor="text-primary"
        />
        <StatCard
          title="المستودعات النشطة"
          value={activeWarehouses}
          icon={CheckCircle2}
          iconBg="bg-emerald-500/10"
          iconColor="text-emerald-500"
        />
        <StatCard
          title="إجمالي السلع المخزنة"
          value={fmt(totalStock)}
          icon={Package}
          iconBg="bg-primary/10"
          iconColor="text-primary"
        />
      </div>

      {/* ── Table Card ──────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">

        {/* Export Toolbar */}
        <div className="px-5 py-3 border-b border-border flex justify-between items-center bg-bg3/20">
          <div className="flex gap-2 flex-wrap">
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-bold text-muted-foreground hover:bg-bg3 transition-colors">
              <Printer size={13} /> طباعة
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-bold text-muted-foreground hover:bg-bg3 transition-colors">
              <FileText size={13} /> سحب
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/30 text-xs font-bold text-red-500 hover:bg-red-500/10 transition-colors">
              <FileText size={13} /> PDF
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-500/30 text-xs font-bold text-emerald-500 hover:bg-emerald-500/10 transition-colors">
              <FileSpreadsheet size={13} /> Excel
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-bold text-muted-foreground hover:bg-bg3 transition-colors">
              <Copy size={13} /> نسخ
            </button>
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-end">
            {/* Search */}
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

            {/* Per-page */}
            <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
              <select
                value={perPage}
                onChange={e => setPerPage(e.target.value)}
                className="bg-bg3/50 border border-border rounded-lg px-2 py-1.5 text-xs font-bold text-foreground focus:outline-none"
              >
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
              </select>
              سجلات
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-sm text-right">
            <thead className="bg-bg3/50 border-b border-border">
              <tr>
                {[
                  "اسم المستودع",
                  "الموقع / العنوان",
                  "أمين المستودع (المسؤول)",
                  "إجمالي أقسام",
                  "القيمة الإجمالية",
                  "الحالة",
                  "العمليات",
                ].map(h => (
                  <th
                    key={h}
                    className="px-5 py-3.5 text-[11px] font-black text-muted-foreground uppercase tracking-wider whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-14 text-center">
                    <div className="flex flex-col items-center gap-3 text-muted-foreground">
                      <Warehouse size={38} className="opacity-20" />
                      <p className="text-sm font-semibold">لا توجد بيانات متاحة في هذا الجدول</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map(w => (
                  <tr key={w.id} className="hover:bg-bg3/30 transition-colors group">

                    {/* Name */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:border-primary/40 transition-colors">
                          <Warehouse size={17} className="text-primary" />
                        </div>
                        <span className="font-black text-foreground whitespace-nowrap">{w.name}</span>
                      </div>
                    </td>

                    {/* Location */}
                    <td className="px-5 py-4 text-muted-foreground font-semibold text-xs whitespace-nowrap">
                      {w.location}
                    </td>

                    {/* Manager */}
                    <td className="px-5 py-4 text-muted-foreground font-semibold text-xs whitespace-nowrap">
                      {w.manager}
                    </td>

                    {/* Total Items */}
                    <td className="px-5 py-4">
                      <span className="inline-block px-2.5 py-1 rounded-lg text-xs font-black bg-blue-500/10 text-blue-500 border border-blue-500/20">
                        {w.totalItems} صنف
                      </span>
                    </td>

                    {/* Total Value */}
                    <td className="px-5 py-4 font-black text-foreground whitespace-nowrap">
                      {fmt(w.totalValue)}
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border ${
                          w.status === "نشط"
                            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/25"
                            : "bg-red-500/10 text-red-500 border-red-500/25"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            w.status === "نشط" ? "bg-emerald-400" : "bg-red-400"
                          }`}
                        />
                        {w.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5 opacity-70 group-hover:opacity-100 transition-opacity">
                        <button
                          className="w-7 h-7 rounded-lg bg-bg3 hover:bg-blue-500/10 hover:text-blue-500 flex items-center justify-center transition-colors text-muted-foreground"
                          title="عرض"
                        >
                          <Eye size={13} />
                        </button>
                        <button
                          className="w-7 h-7 rounded-lg bg-bg3 hover:bg-amber-500/10 hover:text-amber-500 flex items-center justify-center transition-colors text-muted-foreground"
                          title="تعديل"
                        >
                          <Edit size={13} />
                        </button>
                        <button
                          className="w-7 h-7 rounded-lg bg-bg3 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-colors text-muted-foreground"
                          title="حذف"
                        >
                          <Trash2 size={13} />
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
            عرض من 1 إلى {filtered.length} من أصل {WAREHOUSES.length} سجل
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
