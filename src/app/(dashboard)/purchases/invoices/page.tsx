"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Plus, Search, ShoppingCart, Wallet, CheckCircle2, AlertCircle,
  Eye, FileSpreadsheet, Printer, FileText,
  ChevronLeft, ChevronRight, CalendarDays,
} from "lucide-react";

const PURCHASE_INVOICES = [
  { id: "PO-20260330-0001", supplier: "مؤسسة الرياض لتوريد الآلات المرفاية",            supplierCode: "Sup-3451", warehouse: "المستودع الرئيسي", date: "2026-03-30", receiveStatus: "تم الاستلام", payStatus: "مدفوعة", total: 26_749.00 },
  { id: "PO-20260405-0002", supplier: "الشركة النيلية المتكاملة للمقاولات الكهربائية",  supplierCode: "Sup-1190", warehouse: "المستودع الرئيسي", date: "2026-04-05", receiveStatus: "تم الاستلام", payStatus: "مدفوعة", total: 13_627.50 },
  { id: "PO-20260410-0003", supplier: "مؤسسة الرياض لتوريد الآلات المرفاية",            supplierCode: "Sup-3451", warehouse: "المستودع الفرعي",  date: "2026-04-10", receiveStatus: "تم الاستلام", payStatus: "مدفوعة", total: 34_856.50 },
  { id: "PO-20260415-0004", supplier: "مؤسسة الرياض لتوريد الآلات المرفاية",            supplierCode: "Sup-3451", warehouse: "المستودع الرئيسي", date: "2026-04-15", receiveStatus: "تم الاستلام", payStatus: "مدفوعة", total: 21_154.50 },
  { id: "PO-20260420-0005", supplier: "مؤسسة الرياض لتوريد الآلات المرفاية",            supplierCode: "Sup-3451", warehouse: "المستودع الفرعي",  date: "2026-04-20", receiveStatus: "تم الاستلام", payStatus: "مدفوعة", total: 28_834.00 },
  { id: "PO-20260426-0006", supplier: "مؤسسة الرياض لتوريد الآلات المرفاية",            supplierCode: "Sup-3451", warehouse: "المستودع الفرعي",  date: "2026-04-26", receiveStatus: "تم الاستلام", payStatus: "مدفوعة", total: 17_904.00 },
  { id: "PO-20260430-0007", supplier: "الشركة النيلية المتكاملة للمقاولات الكهربائية",  supplierCode: "Sup-1190", warehouse: "المستودع الرئيسي", date: "2026-04-30", receiveStatus: "تم الاستلام", payStatus: "مدفوعة", total: 21_344.00 },
  { id: "PO-20260506-0008", supplier: "مؤسسة الرياض لتوريد الآلات المرفاية",            supplierCode: "Sup-3451", warehouse: "المستودع الفرعي",  date: "2026-05-06", receiveStatus: "تم الاستلام", payStatus: "مدفوعة", total: 28_922.50 },
  { id: "PO-20260512-0009", supplier: "شركة الدلتا للمواد الغذائية",                    supplierCode: "Sup-0872", warehouse: "المستودع الرئيسي", date: "2026-05-12", receiveStatus: "تم الاستلام", payStatus: "مدفوعة", total: 19_600.00 },
  { id: "PO-20260518-0010", supplier: "مصنع الأهرام للأثاث المكتبي",                    supplierCode: "Sup-0233", warehouse: "المستودع الرئيسي", date: "2026-05-18", receiveStatus: "قيد الاستلام", payStatus: "غير مدفوعة", total: 41_550.00 },
  { id: "PO-20260525-0011", supplier: "شركة الدلتا للمواد الغذائية",                    supplierCode: "Sup-0872", warehouse: "المستودع الفرعي",  date: "2026-05-25", receiveStatus: "تم الاستلام", payStatus: "مدفوعة", total: 38_850.00 },
  { id: "PO-20260602-0012", supplier: "مؤسسة الرياض لتوريد الآلات المرفاية",            supplierCode: "Sup-3451", warehouse: "المستودع الرئيسي", date: "2026-06-02", receiveStatus: "تم الاستلام", payStatus: "مدفوعة", total: 22_400.00 },
];

const PAY_STYLES: Record<string, string> = {
  "مدفوعة":      "bg-primary/10 text-primary border-primary/20",
  "غير مدفوعة":  "bg-red/10 text-red border-red/20",
  "جزئية":       "bg-amber-500/10 text-amber-600 border-amber-500/20",
};

const RECEIVE_STYLES: Record<string, string> = {
  "تم الاستلام":   "bg-primary/10 text-primary border-primary/20",
  "قيد الاستلام":  "bg-amber-500/10 text-amber-600 border-amber-500/20",
  "لم يُستلم":     "bg-gray-500/10 text-gray-500 border-gray-500/20",
};

export default function PurchaseInvoicesPage() {
  const [search, setSearch]     = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo]     = useState("");

  const totalInvoices = PURCHASE_INVOICES.length;
  const totalValue    = PURCHASE_INVOICES.reduce((s, p) => s + p.total, 0);
  const paidValue     = PURCHASE_INVOICES.filter(p => p.payStatus === "مدفوعة").reduce((s, p) => s + p.total, 0);
  const unpaidValue   = PURCHASE_INVOICES.filter(p => p.payStatus === "غير مدفوعة").reduce((s, p) => s + p.total, 0);

  const filtered = PURCHASE_INVOICES.filter(p =>
    search === "" ||
    p.id.includes(search) ||
    p.supplier.includes(search) ||
    p.supplierCode.includes(search)
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500" dir="rtl">

      {/* Header */}
      <div className="flex items-center justify-between">
        <Link href="/purchases/invoices/new" className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white text-xs font-black rounded-xl transition-colors shadow-md shadow-primary/20">
          <Plus size={15} />
          فاتورة شراء جديدة
        </Link>
        <div className="text-right">
          <h1 className="text-2xl font-black text-foreground">فواتير الشراء</h1>
          <p className="text-sm text-muted-foreground font-semibold mt-1">
            عرض وإدارة فواتير شراء السلع وتوريدات المخزون والمورد وحالة الدفع والاستلام الخاصة بها
          </p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <ShoppingCart size={24} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-muted-foreground">إجمالي الفواتير</p>
            <p className="text-2xl font-black text-foreground">{totalInvoices}</p>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <Wallet size={24} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-muted-foreground">إجمالي قيمة المشتريات</p>
            <p className="text-lg font-black text-foreground">
              {totalValue.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م
            </p>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <CheckCircle2 size={24} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-muted-foreground">المبالغ المسددة الكلية</p>
            <p className="text-lg font-black text-foreground">
              {paidValue.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م
            </p>
          </div>
        </div>

        <div className="bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20 rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
            <AlertCircle size={24} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-amber-600">فواتير غير مسددة بالكامل</p>
            <p className="text-lg font-black text-amber-600">
              {unpaidValue.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م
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
              { label: "طباعة", icon: <Printer size={13} /> },
              { label: "PDF",   icon: <FileText size={13} />,        cls: "text-red-500"     },
              { label: "Excel", icon: <FileSpreadsheet size={13} />, cls: "text-primary" },
              { label: "سحب",  icon: <FileText size={13} /> },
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
                className="bg-bg3/50 border border-border rounded-xl py-2 pl-4 pr-9 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-right w-48"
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
              <option>50</option>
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
                  "رقم المرجع",
                  "المورد",
                  "المستودع",
                  "تاريخ الشراء",
                  "حالة الاستلام",
                  "حالة السداد",
                  "الإجمالي",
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
                  <td colSpan={8} className="px-4 py-12 text-center text-muted-foreground text-sm font-semibold">
                    لا توجد بيانات متاحة في هذا الجدول
                  </td>
                </tr>
              ) : (
                filtered.map(p => (
                  <tr key={p.id} className="hover:bg-bg3/30 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs font-bold text-primary">{p.id}</td>
                    <td className="px-4 py-3">
                      <p className="font-bold text-foreground text-xs truncate max-w-[200px]">{p.supplier}</p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">{p.supplierCode}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{p.warehouse}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-muted-foreground" dir="ltr">{p.date}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${RECEIVE_STYLES[p.receiveStatus] || ""}`}>
                        {p.receiveStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${PAY_STYLES[p.payStatus] || ""}`}>
                        {p.payStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-black text-foreground">
                      {p.total.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م
                    </td>
                    <td className="px-4 py-3">
                      <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-colors" title="عرض">
                        <Eye size={13} />
                      </button>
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
          <span>عرض من 1 إلى {filtered.length} من أصل {PURCHASE_INVOICES.length} سجل</span>
        </div>
      </div>

    </div>
  );
}
