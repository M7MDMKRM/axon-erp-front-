"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Plus, Search, Receipt, TrendingUp, Wallet, AlertCircle,
  Edit, Trash2, Eye, FileSpreadsheet, Printer, FileText,
  ChevronLeft, ChevronRight, CalendarDays
} from "lucide-react";

const INVOICES = [
  { id: "INV-20260630-0194", customer: "بدون عملاء", warehouse: "المستودع الرئيسي", type: "نقدي", date: "2026-06-30", deliveryStatus: "مؤكد ابرما", paymentStatus: "مدفوعة", total: 1142.00 },
  { id: "INV-20260630-0193", customer: "بدون عملاء", warehouse: "المستودع الرئيسي", type: "نقدي", date: "2026-06-30", deliveryStatus: "مؤكد ابرما", paymentStatus: "مدفوعة", total: null },
  { id: "INV-20260630-0184", customer: "بدون عملاء", warehouse: "المستودع الرئيسي", type: "نقدي", date: "2026-06-30", deliveryStatus: "مؤكد ابرما", paymentStatus: "مدفوعة", total: 200.00 },
  { id: "INV-20260628-7009", customer: "شركة المكانكوبيترلف المصنوعة", warehouse: "المستودع الرئيسي", type: "أجل", date: "2026-06-29", deliveryStatus: "مؤكد ابرما", paymentStatus: "مرابحة", total: 512.00 },
  { id: "INV-20260628-0814", customer: "شركة المكانكوبيترلف المصنوعة", warehouse: "المستودع الرئيسي", type: "أجل", date: "2026-06-28", deliveryStatus: "مؤكد ابرما", paymentStatus: "مرابحة", total: 413.00 },
  { id: "INV-20260627-0181", customer: "عميل نقدي عام", warehouse: "المستودع الرئيسي", type: "نقدي", date: "2026-06-27", deliveryStatus: "مؤكد ابرما", paymentStatus: "مدفوعة", total: 3961.75 },
  { id: "INV-20260627-0160", customer: "عميل نقدي عام", warehouse: "المستودع الرئيسي", type: "نقدي", date: "2026-06-27", deliveryStatus: "مؤكد ابرما", paymentStatus: "مدفوعة", total: 2756.48 },
  { id: "INV-20260627-0178", customer: "عميل نقدي عام", warehouse: "المستودع الرئيسي", type: "نقدي", date: "2026-06-27", deliveryStatus: "مؤكد ابرما", paymentStatus: "مدفوعة", total: 1378.55 },
  { id: "INV-20260626-0178", customer: "عميل نقدي عام", warehouse: "المستودع الرئيسي", type: "نقدي", date: "2026-06-26", deliveryStatus: "مؤكد ابرما", paymentStatus: "مدفوعة", total: 5867.70 },
  { id: "INV-20260623-0177", customer: "عميل نقدي عام", warehouse: "المستودع الرئيسي", type: "نقدي", date: "2026-06-23", deliveryStatus: "مؤكد ابرما", paymentStatus: "في مرابحة", total: 1104.00 },
  { id: "INV-20260623-0176", customer: "عبد الله بن محمد الدوسري", warehouse: "المستودع الرئيسي", type: "أجل", date: "2026-06-23", deliveryStatus: "مؤكد ابرما", paymentStatus: "مدفوعة", total: 1016.65 },
];

const STATUS_STYLES: Record<string, string> = {
  "مدفوعة": "bg-primary/10 text-primary border-primary/20",
  "مرابحة": "bg-amber-500/10 text-amber-600 border-amber-500/20",
  "في مرابحة": "bg-amber-500/10 text-amber-600 border-amber-500/20",
  "مرتجعة": "bg-red/10 text-red border-red/20",
};

export default function SalesInvoicesPage() {
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const totalInvoices = INVOICES.length;
  const totalSales = 424946.70;
  const totalCollected = 288048.20;
  const unpaid = 59.00;

  const filtered = INVOICES.filter(inv =>
    search === "" || inv.id.includes(search) || inv.customer.includes(search)
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500" dir="rtl">

      {/* Header */}
      <div className="flex items-center justify-between">
        <Link href="/sales/invoices/new" className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white text-xs font-black rounded-xl transition-colors shadow-md shadow-primary/20">
          <Plus size={15} />
          فاتورة مبيعات جديدة
        </Link>
        <div className="text-right">
          <h1 className="text-2xl font-black text-foreground">فواتير المبيعات</h1>
          <p className="text-sm text-muted-foreground font-semibold mt-1">
            عرض وإدارة فواتير بيع البضاعة والاستفسار عن أرصدة السداد ومتابعة حركة مبيعات المستودعات
          </p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <Receipt size={24} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-muted-foreground">إجمالي الفواتير</p>
            <p className="text-2xl font-black text-foreground">{totalInvoices}</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <TrendingUp size={24} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-muted-foreground">إجمالي قيمة المبيعات</p>
            <p className="text-lg font-black text-foreground">{totalSales.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <Wallet size={24} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-muted-foreground">إجمالي المحصلة (الإيرادي)</p>
            <p className="text-lg font-black text-foreground">{totalCollected.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م</p>
          </div>
        </div>
        <div className="bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20 rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
            <AlertCircle size={24} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-amber-600">فواتير غير مسددة</p>
            <p className="text-lg font-black text-amber-600">{unpaid.toFixed(2)} ج.م</p>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-border flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            {[
              { label: "طباعة", icon: <Printer size={13} />, cls: "" },
              { label: "سحب", icon: <FileText size={13} />, cls: "" },
              { label: "PDF", icon: <FileText size={13} />, cls: "text-red" },
              { label: "طباعة", icon: <Printer size={13} />, cls: "" },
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
                {["رقم الفاتورة", "العميل", "المستودع (المصدر)", "تاريخ الرفع", "حالة التوصيل", "حالة السداد", "الإجمالي", "العمليات"].map(h => (
                  <th key={h} className="px-4 py-3 text-[11px] font-black text-muted-foreground uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(inv => (
                <tr key={inv.id} className="hover:bg-bg3/30 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs font-bold text-primary">{inv.id}</td>
                  <td className="px-4 py-3 font-bold text-foreground max-w-[160px] truncate">{inv.customer}</td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">{inv.warehouse}</td>
                  <td className="px-4 py-3 text-xs font-semibold text-muted-foreground" dir="ltr">{inv.date}</td>
                  <td className="px-4 py-3">
                    <span className="text-[11px] font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full">
                      {inv.deliveryStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${STATUS_STYLES[inv.paymentStatus] || "bg-gray-100 text-gray-600"}`}>
                      {inv.paymentStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-black text-foreground">
                    {inv.total !== null ? `${inv.total.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م` : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-colors">
                        <Eye size={13} />
                      </button>
                      <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-amber-500/10 hover:text-amber-500 flex items-center justify-center transition-colors">
                        <Edit size={13} />
                      </button>
                      <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-red/10 hover:text-red flex items-center justify-center transition-colors">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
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
          <span>عرض من 1 إلى {filtered.length} من أصل {INVOICES.length} سجل</span>
        </div>
      </div>

    </div>
  );
}
