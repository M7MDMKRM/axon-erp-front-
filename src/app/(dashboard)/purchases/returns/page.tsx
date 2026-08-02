"use client";

import { useState } from "react";
import {
  Plus, Search, FileText, RotateCcw, PackageX, AlertTriangle,
  Edit, Trash2, Eye, FileSpreadsheet, Printer,
  ChevronLeft, ChevronRight, CalendarDays, CheckCircle2, XCircle
} from "lucide-react";

// ─── Mock Data ─────────────────────────────────────────────────────────────
const RETURNS = [
  {
    id: "PR-20260630-0009",
    originalInvoice: "PO-20260625-0041",
    supplier: "شركة النيل للاستيراد والتصدير",
    warehouse: "المستودع الرئيسي",
    date: "2026-06-30",
    total: 8400.00,
    status: "معلق",
  },
  {
    id: "PR-20260629-0008",
    originalInvoice: "PO-20260620-0038",
    supplier: "مؤسسة الفجر للمواد الغذائية",
    warehouse: "مستودع الفرع الثاني",
    date: "2026-06-29",
    total: 23150.00,
    status: "مكتمل",
  },
  {
    id: "PR-20260628-0007",
    originalInvoice: "PO-20260618-0035",
    supplier: "شركة البيان للأجهزة الكهربائية",
    warehouse: "المستودع الرئيسي",
    date: "2026-06-28",
    total: 5750.00,
    status: "مكتمل",
  },
  {
    id: "PR-20260627-0006",
    originalInvoice: "PO-20260615-0031",
    supplier: "مجموعة الخليج للمعدات",
    warehouse: "مستودع الإنتاج",
    date: "2026-06-27",
    total: 41200.00,
    status: "ملغي",
  },
  {
    id: "PR-20260626-0005",
    originalInvoice: "PO-20260612-0028",
    supplier: "شركة سيناء للكيماويات",
    warehouse: "المستودع الرئيسي",
    date: "2026-06-26",
    total: 12900.00,
    status: "مكتمل",
  },
  {
    id: "PR-20260624-0004",
    originalInvoice: "PO-20260610-0024",
    supplier: "مكتب الأندلس للقرطاسية",
    warehouse: "مستودع الفرع الأول",
    date: "2026-06-24",
    total: 3200.00,
    status: "معلق",
  },
  {
    id: "PR-20260622-0003",
    originalInvoice: "PO-20260605-0019",
    supplier: "شركة الدلتا للأثاث والديكور",
    warehouse: "المستودع الرئيسي",
    date: "2026-06-22",
    total: 18600.00,
    status: "مكتمل",
  },
  {
    id: "PR-20260620-0002",
    originalInvoice: "PO-20260602-0015",
    supplier: "مؤسسة الربيع للتوزيع",
    warehouse: "مستودع الفرع الثاني",
    date: "2026-06-20",
    total: 7350.00,
    status: "ملغي",
  },
];

// ─── Status Config ──────────────────────────────────────────────────────────
const STATUS_CONFIG: Record<string, { style: string; icon: React.ReactNode }> = {
  "معلق":   {
    style: "bg-amber-500/10 text-amber-500 border-amber-500/25",
    icon: <AlertTriangle size={10} />
  },
  "مكتمل": {
    style: "bg-emerald-500/10 text-emerald-500 border-emerald-500/25",
    icon: <CheckCircle2 size={10} />
  },
  "ملغي":  {
    style: "bg-red-500/10 text-red-500 border-red-500/25",
    icon: <XCircle size={10} />
  },
};

// ─── Helpers ────────────────────────────────────────────────────────────────
const fmt = (n: number) =>
  n.toLocaleString("ar-EG", { minimumFractionDigits: 2 }) + " ج.م";

// ─── Component ──────────────────────────────────────────────────────────────
export default function PurchaseReturnsPage() {
  const [search, setSearch]     = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo]     = useState("");
  const [perPage, setPerPage]   = useState("10");

  /* ── Stats ── */
  const totalReturns    = RETURNS.length;
  const totalValue      = RETURNS.reduce((s, r) => s + r.total, 0);
  const completedValue  = RETURNS.filter(r => r.status === "مكتمل").reduce((s, r) => s + r.total, 0);
  const pendingCount    = RETURNS.filter(r => r.status === "معلق").length;

  /* ── Filter ── */
  const filtered = RETURNS.filter(r => {
    const q = search.toLowerCase();
    return (
      q === "" ||
      r.id.toLowerCase().includes(q) ||
      r.originalInvoice.toLowerCase().includes(q) ||
      r.supplier.includes(search) ||
      r.warehouse.includes(search)
    );
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500" dir="rtl">

      {/* ── Page Header ─────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <button className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-red-700 text-white text-xs font-black rounded-xl transition-all duration-200 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] active:scale-[0.98]">
          <Plus size={15} />
          تسجيل مرتجع مشتريات
        </button>

        <div className="text-right">
          <h1 className="text-2xl font-black text-foreground">
            مرتجعات المشتريات
          </h1>
          <p className="text-sm text-muted-foreground font-semibold mt-1">
            عرض وإدارة مرتجعات المشتريات، مراجعة الأصناف المرتجعة من الموردين ومتابعة الحالة
          </p>
        </div>
      </div>

      {/* ── Stat Cards ──────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

        {/* Total Returns */}
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:border-primary/30 transition-colors">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <RotateCcw size={22} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-muted-foreground">إجمالي المرتجعات</p>
            <p className="text-2xl font-black text-foreground">{totalReturns}</p>
          </div>
        </div>

        {/* Total Value */}
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:border-blue-500/30 transition-colors">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
            <FileText size={22} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-muted-foreground">إجمالي قيمة المرتجعات</p>
            <p className="text-base font-black text-foreground leading-tight mt-0.5">{fmt(totalValue)}</p>
          </div>
        </div>

        {/* Completed Value */}
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:border-emerald-500/30 transition-colors">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
            <PackageX size={22} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-muted-foreground">قيمة المرتجعات المكتملة</p>
            <p className="text-base font-black text-foreground leading-tight mt-0.5">{fmt(completedValue)}</p>
          </div>
        </div>

        {/* Pending */}
        <div className="bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20 rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
            <AlertTriangle size={22} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-amber-600 dark:text-amber-500">مرتجعات قيد الانتظار</p>
            <p className="text-2xl font-black text-amber-600 dark:text-amber-400">{pendingCount}</p>
          </div>
        </div>
      </div>

      {/* ── Table Card ──────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">

        {/* Toolbar */}
        <div className="p-4 border-b border-border flex items-center justify-between gap-3 flex-wrap">

          {/* Export buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            {[
              { label: "طباعة",  icon: <Printer size={13} />,       cls: "text-muted-foreground" },
              { label: "سحب",    icon: <FileText size={13} />,       cls: "text-muted-foreground" },
              { label: "PDF",    icon: <FileText size={13} />,       cls: "text-red-500" },
              { label: "Excel",  icon: <FileSpreadsheet size={13} />, cls: "text-emerald-500" },
            ].map((btn, i) => (
              <button
                key={i}
                className={`flex items-center gap-1.5 px-3 py-1.5 border border-border rounded-lg text-xs font-bold hover:bg-bg3 transition-colors ${btn.cls}`}
              >
                {btn.icon} {btn.label}
              </button>
            ))}
          </div>

          {/* Filters */}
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

            {/* Date range */}
            <div className="flex items-center gap-2 bg-bg3/50 border border-border rounded-xl px-3 py-2">
              <CalendarDays size={13} className="text-muted-foreground" />
              <input
                type="date"
                value={dateTo}
                onChange={e => setDateTo(e.target.value)}
                className="bg-transparent text-xs font-bold text-foreground focus:outline-none w-28"
              />
              <span className="text-xs text-muted-foreground">إلى</span>
              <input
                type="date"
                value={dateFrom}
                onChange={e => setDateFrom(e.target.value)}
                className="bg-transparent text-xs font-bold text-foreground focus:outline-none w-28"
              />
              <span className="text-xs text-muted-foreground">من</span>
            </div>

            {/* Per-page */}
            <select
              value={perPage}
              onChange={e => setPerPage(e.target.value)}
              className="bg-bg3/50 border border-border rounded-xl px-3 py-2 text-xs font-bold text-foreground focus:outline-none text-right"
            >
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </select>
            <span className="text-xs font-bold text-muted-foreground">سجلات</span>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead className="bg-bg3/50 border-b border-border">
              <tr>
                {[
                  "رقم المرتجع",
                  "رقم الفاتورة الأصلية",
                  "المورد",
                  "المستودع (المصدر)",
                  "تاريخ المرتجع",
                  "إجمالي المرتجع",
                  "الحالة",
                  "العمليات",
                ].map(h => (
                  <th
                    key={h}
                    className="px-4 py-3 text-[11px] font-black text-muted-foreground uppercase tracking-wider whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-14 text-center">
                    <div className="flex flex-col items-center gap-3 text-muted-foreground">
                      <RotateCcw size={36} className="opacity-20" />
                      <p className="text-sm font-semibold">
                        لا توجد بيانات متاحة في هذا الجدول
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map(r => {
                  const cfg = STATUS_CONFIG[r.status];
                  return (
                    <tr
                      key={r.id}
                      className="hover:bg-bg3/30 transition-colors group"
                    >
                      {/* Return ID */}
                      <td className="px-4 py-3 font-mono text-xs font-bold text-primary whitespace-nowrap">
                        {r.id}
                      </td>

                      {/* Original Invoice */}
                      <td className="px-4 py-3 font-mono text-xs font-semibold text-blue-500 whitespace-nowrap">
                        {r.originalInvoice}
                      </td>

                      {/* Supplier */}
                      <td className="px-4 py-3 font-bold text-foreground max-w-[180px] truncate">
                        {r.supplier}
                      </td>

                      {/* Warehouse */}
                      <td className="px-4 py-3 text-xs text-muted-foreground font-semibold whitespace-nowrap">
                        {r.warehouse}
                      </td>

                      {/* Date */}
                      <td className="px-4 py-3 text-xs font-semibold text-muted-foreground whitespace-nowrap" dir="ltr">
                        {r.date}
                      </td>

                      {/* Total */}
                      <td className="px-4 py-3 font-black text-foreground whitespace-nowrap">
                        {fmt(r.total)}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full border ${cfg?.style ?? "bg-gray-500/10 text-gray-500 border-gray-500/25"}`}>
                          {cfg?.icon}
                          {r.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3">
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
        <div className="p-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground font-semibold">
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-bg3 transition-colors">
              <ChevronRight size={14} />
            </button>
            <span className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-black shadow-sm shadow-primary/30">
              1
            </span>
            <button className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-bg3 transition-colors">
              <ChevronLeft size={14} />
            </button>
          </div>
          <span>
            عرض من 1 إلى {filtered.length} من أصل {RETURNS.length} سجل
          </span>
        </div>
      </div>

    </div>
  );
}
