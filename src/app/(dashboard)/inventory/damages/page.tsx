"use client";

import { useState } from "react";
import {
  Plus, Search, Printer, FileText, FileSpreadsheet, Copy,
  ChevronLeft, ChevronRight, ArrowLeftRight, CalendarDays,
  AlertTriangle, Flame, TrendingDown,
  Eye, Edit, Trash2,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface DamageRow {
  id: string;
  warehouse: string;
  date: string;
  lossCost: number;
  responsible: string;
  reason: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const DAMAGES: DamageRow[] = [
  {
    id: "DMG-20260630-0007",
    warehouse: "المستودع الرئيسي",
    date: "2026-06-30",
    lossCost: 3200.00,
    responsible: "أحمد محمود",
    reason: "كسر أثناء النقل",
  },
  {
    id: "DMG-20260627-0006",
    warehouse: "مستودع الفرع الثاني",
    date: "2026-06-27",
    lossCost: 750.50,
    responsible: "محمد علي",
    reason: "تلف بسبب الرطوبة",
  },
  {
    id: "DMG-20260624-0005",
    warehouse: "المستودع الرئيسي",
    date: "2026-06-24",
    lossCost: 5100.00,
    responsible: "سارة إبراهيم",
    reason: "مفقودات جرد",
  },
  {
    id: "DMG-20260620-0004",
    warehouse: "مستودع الإنتاج",
    date: "2026-06-20",
    lossCost: 1850.00,
    responsible: "خالد عبد الله",
    reason: "عطل في وحدة التبريد",
  },
  {
    id: "DMG-20260615-0003",
    warehouse: "مستودع الفرع الأول",
    date: "2026-06-15",
    lossCost: 420.00,
    responsible: "هاني سمير",
    reason: "انتهاء الصلاحية",
  },
  {
    id: "DMG-20260610-0002",
    warehouse: "المستودع الرئيسي",
    date: "2026-06-10",
    lossCost: 2300.00,
    responsible: "أحمد محمود",
    reason: "سرقة مكتشفة بالجرد",
  },
  {
    id: "DMG-20260605-0001",
    warehouse: "مستودع الإنتاج",
    date: "2026-06-05",
    lossCost: 980.00,
    responsible: "محمد علي",
    reason: "كسر أثناء التخزين",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (n: number) =>
  n.toLocaleString("ar-EG", { minimumFractionDigits: 2 }) + " ج.م";

// ─── Stat Card ────────────────────────────────────────────────────────────────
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
        <Icon size={26} strokeWidth={2} className={iconColor} />
      </div>
      {/* Decorative edge line */}
      <div className={`absolute top-0 right-0 h-full w-1 bg-transparent transition-colors ${iconColor.includes('red') ? 'group-hover:bg-red-500' : iconColor.includes('green') || iconColor.includes('emerald') ? 'group-hover:bg-emerald-500' : iconColor.includes('amber') || iconColor.includes('yellow') ? 'group-hover:bg-amber-500' : 'group-hover:bg-primary'}`}></div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function DamagesPage() {
  const [search, setSearch]     = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo]     = useState("");
  const [perPage, setPerPage]   = useState("10");

  /* ── Stats ── */
  const totalCount   = DAMAGES.length;
  const totalLoss    = DAMAGES.reduce((s, d) => s + d.lossCost, 0);
  const avgLoss      = totalCount > 0 ? totalLoss / totalCount : 0;

  /* ── Filter ── */
  const filtered = DAMAGES.filter(d => {
    const q = search.toLowerCase();
    return (
      q === "" ||
      d.id.toLowerCase().includes(q) ||
      d.warehouse.includes(search) ||
      d.responsible.includes(search) ||
      d.reason.includes(search)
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
          <h1 className="text-2xl font-black text-foreground">
            البضائع التالفة والمفقودات{" "}
            <span className="text-muted-foreground font-bold text-lg">(Damages)</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            عرض وتسجيل التوالف والمفقودات من المستودعات مع إثبات الخسائر الناتجة بدقة محاسبية تلقائياً
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Date filter bar */}
          <div className="flex items-center bg-bg3 border border-border rounded-xl p-1.5 px-4 text-sm font-semibold shadow-inner gap-2">
            <CalendarDays size={15} className="text-muted-foreground" />
            <span className="text-muted-foreground">الفترة:</span>
            <span className="text-primary cursor-pointer hover:underline font-bold">
              تصفية سريعة
            </span>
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

          {/* Add button */}
          <button className="flex items-center gap-2 bg-primary hover:bg-red-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
            <Plus size={16} strokeWidth={3} />
            تسجيل تالف جديد
          </button>
        </div>
      </div>

      {/* ── Stat Cards ──────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <StatCard
          title="عدد عمليات التالف"
          value={totalCount}
          icon={AlertTriangle}
          iconBg="bg-primary/10"
          iconColor="text-primary"
        />
        <StatCard
          title="إجمالي خسائر التالف"
          value={fmt(totalLoss)}
          icon={Flame}
          iconBg="bg-primary/10"
          iconColor="text-primary"
        />
        <StatCard
          title="متوسط قيمة الخسارة"
          value={fmt(avgLoss)}
          icon={TrendingDown}
          iconBg="bg-primary/10"
          iconColor="text-primary"
        />
      </div>

      {/* ── Table Card ──────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">

        {/* Toolbar */}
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
              <Search
                size={14}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
              />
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
                {[
                  "رقم المعاملة",
                  "المستودع",
                  "تاريخ التسجيل",
                  "سبب التلف / الفقد",
                  "كلفة الخسائر",
                  "المسؤول",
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
                      <AlertTriangle size={38} className="opacity-20" />
                      <p className="text-sm font-semibold">
                        لا توجد بيانات متاحة في هذا الجدول
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map(d => (
                  <tr
                    key={d.id}
                    className="hover:bg-bg3/30 transition-colors group"
                  >
                    {/* ID */}
                    <td className="px-5 py-4 font-mono text-xs font-black text-primary whitespace-nowrap">
                      {d.id}
                    </td>

                    {/* Warehouse */}
                    <td className="px-5 py-4 font-bold text-foreground whitespace-nowrap">
                      {d.warehouse}
                    </td>

                    {/* Date */}
                    <td
                      className="px-5 py-4 text-xs font-semibold text-muted-foreground whitespace-nowrap"
                      dir="ltr"
                    >
                      {d.date}
                    </td>

                    {/* Reason */}
                    <td className="px-5 py-4 max-w-[200px]">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-lg">
                        <AlertTriangle size={10} />
                        {d.reason}
                      </span>
                    </td>

                    {/* Loss Cost */}
                    <td className="px-5 py-4">
                      <span className="font-black text-primary text-sm">
                        {fmt(d.lossCost)}
                      </span>
                    </td>

                    {/* Responsible */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xs font-black shrink-0">
                          {d.responsible.charAt(0)}
                        </div>
                        <span className="text-xs font-bold text-foreground whitespace-nowrap">
                          {d.responsible}
                        </span>
                      </div>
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
            عرض من 1 إلى {filtered.length} من أصل {DAMAGES.length} سجل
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
