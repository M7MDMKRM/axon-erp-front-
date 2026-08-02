"use client";

import { useState } from "react";
import {
  Plus, Search, RotateCcw, TrendingDown, Wallet, PackageX,
  Edit, Trash2, Eye, FileSpreadsheet, Printer, FileText,
  ChevronLeft, ChevronRight, CalendarDays
} from "lucide-react";

const RETURNS = [
  { id: "RET-20260630-0012", invoiceId: "INV-20260630-0194", customer: "شركة النيل للتجارة",            warehouse: "المستودع الرئيسي", date: "2026-06-30", total: 1142.00 },
  { id: "RET-20260629-0011", invoiceId: "INV-20260628-7009", customer: "شركة المكانكوبيترلف المصنوعة", warehouse: "المستودع الرئيسي", date: "2026-06-29", total: 512.00  },
  { id: "RET-20260628-0010", invoiceId: "INV-20260627-0181", customer: "عميل نقدي عام",                warehouse: "المستودع الفرعي",  date: "2026-06-28", total: 3961.75 },
  { id: "RET-20260627-0009", invoiceId: "INV-20260627-0160", customer: "عميل نقدي عام",                warehouse: "المستودع الرئيسي", date: "2026-06-27", total: 2756.48 },
  { id: "RET-20260626-0008", invoiceId: "INV-20260626-0178", customer: "مجموعة الأندلس التجارية",     warehouse: "المستودع الرئيسي", date: "2026-06-26", total: 870.00  },
  { id: "RET-20260625-0007", invoiceId: "INV-20260623-0176", customer: "عبد الله بن محمد الدوسري",   warehouse: "المستودع الفرعي",  date: "2026-06-25", total: 1016.65 },
  { id: "RET-20260624-0006", invoiceId: "INV-20260623-0177", customer: "شركة الخليج للأغذية",         warehouse: "المستودع الرئيسي", date: "2026-06-24", total: 504.00  },
];

export default function SalesReturnsPage() {
  const [search, setSearch]     = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo]     = useState("");

  const totalReturns = RETURNS.length;
  const totalValue   = RETURNS.reduce((s, r) => s + r.total, 0);
  const avgValue     = totalValue / totalReturns;

  const filtered = RETURNS.filter(r =>
    search === "" ||
    r.id.includes(search) ||
    r.invoiceId.includes(search) ||
    r.customer.includes(search)
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500" dir="rtl">

      {/* Header */}
      <div className="flex items-center justify-between">
        <button className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white text-xs font-black rounded-xl transition-colors shadow-md shadow-primary/20">
          <Plus size={15} />
          تسجيل مرتجع مبيعات
        </button>
        <div className="text-right">
          <h1 className="text-2xl font-black text-foreground">مرتجعات المبيعات</h1>
          <p className="text-sm text-muted-foreground font-semibold mt-1">
            عرض وإدارة مرتجعات البضائع المباعة، وتتبع حركة البضائع المردودة، والأرصدة المالية المستردة
          </p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <RotateCcw size={24} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-muted-foreground">إجمالي مبلغات الأرتجاع</p>
            <p className="text-2xl font-black text-foreground">{totalReturns}</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <TrendingDown size={24} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-muted-foreground">إجمالي قيمة المرتجعات</p>
            <p className="text-lg font-black text-foreground">
              {totalValue.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م
            </p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <Wallet size={24} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-muted-foreground">مجموعة قيمة المرتجع</p>
            <p className="text-lg font-black text-foreground">
              {avgValue.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م
            </p>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">

        {/* Toolbar */}
        <div className="p-4 border-b border-border flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            {[
              { label: "طباعة حرارية", icon: <Printer size={13} /> },
              { label: "سحب",          icon: <FileText size={13} /> },
              { label: "PDF",          icon: <FileText size={13} />,        cls: "text-red-500"     },
              { label: "Excel",        icon: <FileSpreadsheet size={13} />, cls: "text-primary" },
            ].map((btn, i) => (
              <button
                key={i}
                className={`flex items-center gap-1.5 px-3 py-1.5 border border-border rounded-lg text-xs font-bold hover:bg-bg3 transition-colors ${btn.cls || "text-muted-foreground"}`}
              >
                {btn.icon} {btn.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-end">
            <div className="relative">
              <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="البحث السريع..."
                className="bg-bg3/50 border border-border rounded-xl py-2 pl-4 pr-9 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-right w-44"
              />
            </div>
            <div className="flex items-center gap-2 bg-bg3/50 border border-border rounded-xl px-3 py-2">
              <CalendarDays size={13} className="text-muted-foreground" />
              <input type="date" value={dateTo}   onChange={e => setDateTo(e.target.value)}   className="bg-transparent text-xs font-bold text-foreground focus:outline-none w-28" />
              <span className="text-xs text-muted-foreground">إلى</span>
              <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} className="bg-transparent text-xs font-bold text-foreground focus:outline-none w-28" />
              <span className="text-xs text-muted-foreground">من</span>
            </div>
            <select className="bg-bg3/50 border border-border rounded-xl px-3 py-2 text-xs font-bold text-foreground focus:outline-none text-right">
              <option>عرض</option>
              <option>10</option>
              <option>25</option>
            </select>
            <select className="bg-bg3/50 border border-border rounded-xl px-3 py-2 text-xs font-bold text-foreground focus:outline-none text-right">
              <option>سجلات</option>
            </select>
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
                  "العميل",
                  "المستودع (الوجهة)",
                  "تاريخ المرتجع",
                  "إجمالي المرتجع",
                  "العمليات",
                ].map(h => (
                  <th key={h} className="px-4 py-3 text-[11px] font-black text-muted-foreground uppercase tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground text-sm font-semibold">
                    لا توجد بيانات متاحة في هذا الجدول
                  </td>
                </tr>
              ) : (
                filtered.map(r => (
                  <tr key={r.id} className="hover:bg-bg3/30 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs font-bold text-primary">{r.id}</td>
                    <td className="px-4 py-3 font-mono text-xs font-bold text-primary/70">{r.invoiceId}</td>
                    <td className="px-4 py-3 font-bold text-foreground max-w-[180px] truncate">{r.customer}</td>
                    <td className="px-4 py-3 text-muted-foreground text-xs">{r.warehouse}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-muted-foreground" dir="ltr">{r.date}</td>
                    <td className="px-4 py-3 font-black text-primary">
                      {r.total.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-colors" title="عرض">
                          <Eye size={13} />
                        </button>
                        <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-amber-500/10 hover:text-amber-500 flex items-center justify-center transition-colors" title="تعديل">
                          <Edit size={13} />
                        </button>
                        <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-red/10 hover:text-red flex items-center justify-center transition-colors" title="حذف">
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
        <div className="p-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground font-semibold">
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-bg3">
              <ChevronRight size={14} />
            </button>
            <span className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-black">1</span>
            <button className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-bg3">
              <ChevronLeft size={14} />
            </button>
          </div>
          <span>عرض من 1 إلى {filtered.length} من أصل {RETURNS.length} سجل</span>
        </div>
      </div>

    </div>
  );
}
