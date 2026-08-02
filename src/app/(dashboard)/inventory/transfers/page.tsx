"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Plus, Search, Printer, FileText, FileSpreadsheet, Copy,
  ChevronLeft, ChevronRight, ArrowLeftRight, CalendarDays,
  ArrowRightLeft, Eye, Edit, Trash2, CheckCircle2, Clock, XCircle,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface TransferRow {
  id: string;
  fromWarehouse: string;
  toWarehouse: string;
  totalQty: number;
  date: string;
  status: "مكتمل" | "معلق" | "ملغي";
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const TRANSFERS: TransferRow[] = [
  {
    id: "TRF-20260630-0006",
    fromWarehouse: "المستودع الرئيسي",
    toWarehouse: "مستودع الفرع الثاني",
    totalQty: 45.0,
    date: "2026-06-30",
    status: "مكتمل",
  },
  {
    id: "TRF-20260628-0005",
    fromWarehouse: "مستودع الفرع الثاني",
    toWarehouse: "مستودع الإنتاج",
    totalQty: 120.0,
    date: "2026-06-28",
    status: "معلق",
  },
  {
    id: "TRF-20260625-0004",
    fromWarehouse: "المستودع الرئيسي",
    toWarehouse: "مستودع الفرع الأول",
    totalQty: 30.0,
    date: "2026-06-25",
    status: "مكتمل",
  },
  {
    id: "TRF-20260622-0003",
    fromWarehouse: "مستودع الفرع الأول",
    toWarehouse: "المستودع الرئيسي",
    totalQty: 15.0,
    date: "2026-06-22",
    status: "ملغي",
  },
  {
    id: "TRF-20260618-0002",
    fromWarehouse: "المستودع الرئيسي",
    toWarehouse: "مستودع الإنتاج",
    totalQty: 200.0,
    date: "2026-06-18",
    status: "مكتمل",
  },
  {
    id: "TRF-20260615-0001",
    fromWarehouse: "مستودع الإنتاج",
    toWarehouse: "مستودع الفرع الثاني",
    totalQty: 75.0,
    date: "2026-06-15",
    status: "معلق",
  },
];

// ─── Status Config ────────────────────────────────────────────────────────────
const STATUS_CONFIG: Record<
  string,
  { style: string; icon: React.ReactNode }
> = {
  مكتمل: {
    style: "bg-emerald-500/10 text-emerald-500 border-emerald-500/25",
    icon: <CheckCircle2 size={10} />,
  },
  معلق: {
    style: "bg-amber-500/10 text-amber-500 border-amber-500/25",
    icon: <Clock size={10} />,
  },
  ملغي: {
    style: "bg-red-500/10 text-red-500 border-red-500/25",
    icon: <XCircle size={10} />,
  },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (n: number) => n.toLocaleString("ar-EG", { minimumFractionDigits: 1 });

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function TransfersPage() {
  const [search, setSearch]     = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo]     = useState("");
  const [perPage, setPerPage]   = useState("10");

  /* ── Filter ── */
  const filtered = TRANSFERS.filter(t => {
    const q = search.toLowerCase();
    return (
      q === "" ||
      t.id.toLowerCase().includes(q) ||
      t.fromWarehouse.includes(search) ||
      t.toWarehouse.includes(search)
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
          <h1 className="text-2xl font-black text-foreground">التحويلات المخزنية</h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            عرض وإدارة عمليات تحويل البضائع والأصناف بين المخازن والمستودعات المختلفة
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
          <Link href="/inventory/transfers/new" className="flex items-center gap-2 bg-primary hover:bg-red-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
            <Plus size={16} strokeWidth={3} />
            تحويل مخزني جديد
          </Link>
        </div>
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
                  "رقم التحويل",
                  "المستودع المصدر",
                  "المستودع الوجهة",
                  "الكمية الإجمالية",
                  "تاريخ التحويل",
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
                      <ArrowRightLeft size={38} className="opacity-20" />
                      <p className="text-sm font-semibold">
                        لا توجد بيانات متاحة في هذا الجدول
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map(t => {
                  const cfg = STATUS_CONFIG[t.status];
                  return (
                    <tr
                      key={t.id}
                      className="hover:bg-bg3/30 transition-colors group"
                    >
                      {/* Transfer ID */}
                      <td className="px-5 py-4 font-mono text-xs font-black text-primary whitespace-nowrap">
                        {t.id}
                      </td>

                      {/* From Warehouse */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0" />
                          <span className="font-bold text-foreground whitespace-nowrap">
                            {t.fromWarehouse}
                          </span>
                        </div>
                      </td>

                      {/* To Warehouse */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                          <span className="font-bold text-foreground whitespace-nowrap">
                            {t.toWarehouse}
                          </span>
                        </div>
                      </td>

                      {/* Total Qty */}
                      <td className="px-5 py-4">
                        <span className="inline-block text-xs font-black text-foreground bg-bg3 border border-border px-2.5 py-1 rounded-lg">
                          {fmt(t.totalQty)}
                        </span>
                      </td>

                      {/* Date */}
                      <td
                        className="px-5 py-4 text-xs font-semibold text-muted-foreground whitespace-nowrap"
                        dir="ltr"
                      >
                        {t.date}
                      </td>

                      {/* Status */}
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full border ${cfg?.style}`}
                        >
                          {cfg?.icon}
                          {t.status}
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
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-border flex items-center justify-between text-xs font-bold text-muted-foreground bg-bg3/10">
          <span>
            عرض من 1 إلى {filtered.length} من أصل {TRANSFERS.length} سجل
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
