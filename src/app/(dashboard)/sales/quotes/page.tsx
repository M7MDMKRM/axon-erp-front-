"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Plus, Search, FileText, TrendingUp, Clock, CheckCircle2,
  Edit, Trash2, Eye, FileSpreadsheet, Printer,
  ChevronLeft, ChevronRight, CalendarDays, Send, XCircle
} from "lucide-react";

const QUOTES = [
  { id: "QT-20260630-0021", customer: "شركة النيل للتجارة", product: "أجهزة كمبيوتر محمول", dateFrom: "2026-06-30", dateTo: "2026-07-30", status: "معلق", total: 15750.00 },
  { id: "QT-20260629-0020", customer: "مؤسسة الفجر للمقاولات", product: "مواد بناء متنوعة", dateFrom: "2026-06-29", dateTo: "2026-07-15", status: "مقبول", total: 48200.00 },
  { id: "QT-20260628-0019", customer: "شركة البيان للاستيراد", product: "معدات مكتبية", dateFrom: "2026-06-28", dateTo: "2026-07-28", status: "مرسل", total: 9300.00 },
  { id: "QT-20260627-0018", customer: "عبد الرحمن محمد السيد", product: "هواتف ذكية", dateFrom: "2026-06-27", dateTo: "2026-07-10", status: "مرفوض", total: 6120.00 },
  { id: "QT-20260626-0017", customer: "مجموعة الأندلس التجارية", product: "أثاث مكتبي فاخر", dateFrom: "2026-06-26", dateTo: "2026-07-26", status: "مقبول", total: 33500.00 },
  { id: "QT-20260625-0016", customer: "شركة سيناء للصناعات", product: "آلات صناعية", dateFrom: "2026-06-25", dateTo: "2026-07-05", status: "منتهي", total: 125000.00 },
  { id: "QT-20260624-0015", customer: "مكتب المستقبل للاستشارات", product: "برامج محاسبة", dateFrom: "2026-06-24", dateTo: "2026-07-24", status: "معلق", total: 4800.00 },
  { id: "QT-20260623-0014", customer: "شركة الخليج للأغذية", product: "معدات تبريد وتجميد", dateFrom: "2026-06-23", dateTo: "2026-07-23", status: "مرسل", total: 28750.00 },
];

const STATUS_STYLES: Record<string, string> = {
  "معلق":    "bg-amber-500/10 text-amber-600 border-amber-500/20",
  "مرسل":    "bg-primary/10 text-primary border-primary/20",
  "مقبول":   "bg-primary/10 text-primary border-primary/20",
  "مرفوض":   "bg-red/10 text-red border-red/20",
  "منتهي":   "bg-gray-500/10 text-gray-500 border-gray-500/20",
};

export default function SalesQuotesPage() {
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const totalQuotes = QUOTES.length;
  const totalValue = QUOTES.reduce((s, q) => s + q.total, 0);
  const convertedValue = QUOTES.filter(q => q.status === "مقبول").reduce((s, q) => s + q.total, 0);
  const pendingCount = QUOTES.filter(q => q.status === "معلق").length;

  const filtered = QUOTES.filter(q =>
    search === "" || q.id.includes(search) || q.customer.includes(search) || q.product.includes(search)
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500" dir="rtl">

      {/* Header */}
      <div className="flex items-center justify-between">
        <Link href="/sales/quotes/new" className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white text-xs font-black rounded-xl transition-colors shadow-md shadow-primary/20">
          <Plus size={15} />
          عرض سعر جديد
        </Link>
        <div className="text-right">
          <h1 className="text-2xl font-black text-foreground">عروض الأسعار (Quotations)</h1>
          <p className="text-sm text-muted-foreground font-semibold mt-1">
            عرض وإدارة عروض أسعار البضائع والاستفسار عن حالة العروض ومتابعة تحويلها إلى فواتير
          </p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <FileText size={24} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-muted-foreground">إجمالي عروض الأسعار</p>
            <p className="text-2xl font-black text-foreground">{totalQuotes}</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <TrendingUp size={24} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-muted-foreground">تحويل قيمة العروض</p>
            <p className="text-lg font-black text-foreground">{convertedValue.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <CheckCircle2 size={24} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-muted-foreground">إجمالي قيمة العروض</p>
            <p className="text-lg font-black text-foreground">{totalValue.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م</p>
          </div>
        </div>
        <div className="bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20 rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
            <Clock size={24} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-amber-600">عروض قيد الانتظار</p>
            <p className="text-2xl font-black text-amber-600">{pendingCount}</p>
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
              { label: "PDF",          icon: <FileText size={13} />, cls: "text-red-500" },
              { label: "Excel",        icon: <FileSpreadsheet size={13} />, cls: "text-primary" },
            ].map((btn, i) => (
              <button key={i} className={`flex items-center gap-1.5 px-3 py-1.5 border border-border rounded-lg text-xs font-bold hover:bg-bg3 transition-colors ${btn.cls || "text-muted-foreground"}`}>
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
              <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} className="bg-transparent text-xs font-bold text-foreground focus:outline-none w-28" />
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
                {["رقم عرض السعر", "العميل", "المنتج", "تاريخ العرض", "تاريخ الانتهاء", "الحالة", "الإجمالي", "العمليات"].map(h => (
                  <th key={h} className="px-4 py-3 text-[11px] font-black text-muted-foreground uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-muted-foreground text-sm font-semibold">
                    لا توجد بيانات متاحة في هذا الجدول
                  </td>
                </tr>
              ) : (
                filtered.map(q => (
                  <tr key={q.id} className="hover:bg-bg3/30 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs font-bold text-primary">{q.id}</td>
                    <td className="px-4 py-3 font-bold text-foreground max-w-[180px] truncate">{q.customer}</td>
                    <td className="px-4 py-3 text-muted-foreground text-xs max-w-[160px] truncate">{q.product}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-muted-foreground" dir="ltr">{q.dateFrom}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-muted-foreground" dir="ltr">{q.dateTo}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${STATUS_STYLES[q.status] || "bg-gray-100 text-gray-600"}`}>
                        {q.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-black text-foreground">
                      {q.total.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-colors" title="عرض">
                          <Eye size={13} />
                        </button>
                        <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-colors" title="إرسال">
                          <Send size={13} />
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
            <button className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-bg3"><ChevronRight size={14} /></button>
            <span className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-black">1</span>
            <button className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-bg3"><ChevronLeft size={14} /></button>
          </div>
          <span>عرض من 1 إلى {filtered.length} من أصل {QUOTES.length} سجل</span>
        </div>
      </div>

    </div>
  );
}
