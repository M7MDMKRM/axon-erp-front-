"use client";

import { useState } from "react";
import {
  Banknote, Plus, Search, CalendarDays, ArrowLeftRight, Trash2, Edit, Eye, ArrowDownToLine, ArrowUpFromLine
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type VoucherType = "سند قبض" | "سند صرف";

interface Voucher {
  id: string;
  type: VoucherType;
  party: string; // المستفيد / الجهة
  method: string;
  date: string;
  amount: number;
  notes: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const VOUCHERS: Voucher[] = [
  { id: "RCT-20260330-0001", type: "سند قبض", party: "شركة المقاولات الحديثة المحدودة", method: "حساب بنكي / تحويل", date: "2026-03-30", amount: 954.50, notes: "سداد ذمم مدينة: استلام دفعة من العميل: شركة المقاولات الحديثة المحدودة" },
  { id: "RCT-20260410-0002", type: "سند قبض", party: "شركة المقاولات الحديثة المحدودة", method: "حساب بنكي / تحويل", date: "2026-04-10", amount: 6711.90, notes: "سداد ذمم مدينة: استلام دفعة من العميل: شركة المقاولات الحديثة المحدودة" },
  { id: "RCT-20260420-0003", type: "سند قبض", party: "عبد الله بن محمد الدوسري", method: "حساب بنكي / تحويل", date: "2026-04-20", amount: 23303.60, notes: "سداد ذمم مدينة: استلام دفعة من العميل: عبد الله بن محمد الدوسري" },
  { id: "RCT-20260430-0004", type: "سند قبض", party: "عبد الله بن محمد الدوسري", method: "حساب بنكي / تحويل", date: "2026-04-30", amount: 21709.70, notes: "سداد ذمم مدينة: استلام دفعة من العميل: عبد الله بن محمد الدوسري" },
  { id: "RCT-20260510-0005", type: "سند قبض", party: "عبد الله بن محمد الدوسري", method: "حساب بنكي / تحويل", date: "2026-05-10", amount: 12400.45, notes: "سداد ذمم مدينة: استلام دفعة من العميل: عبد الله بن محمد الدوسري" },
  { id: "RCT-20260520-0006", type: "سند قبض", party: "شركة المقاولات الحديثة المحدودة", method: "حساب بنكي / تحويل", date: "2026-05-20", amount: 35088.51, notes: "سداد ذمم مدينة: استلام دفعة من العميل: شركة المقاولات الحديثة المحدودة" },
  { id: "RCT-20260530-0007", type: "سند قبض", party: "شركة المقاولات الحديثة المحدودة", method: "حساب بنكي / تحويل", date: "2026-05-30", amount: 24075.68, notes: "سداد ذمم مدينة: استلام دفعة من العميل: شركة المقاولات الحديثة المحدودة" },
  { id: "RCT-20260610-0008", type: "سند قبض", party: "شركة المقاولات الحديثة المحدودة", method: "حساب بنكي / تحويل", date: "2026-06-10", amount: 18577.32, notes: "سداد ذمم مدينة: استلام دفعة من العميل: شركة المقاولات الحديثة المحدودة" },
  { id: "RCT-20260620-0009", type: "سند قبض", party: "عبد الله بن محمد الدوسري", method: "حساب بنكي / تحويل", date: "2026-06-20", amount: 35529.25, notes: "سداد ذمم مدينة: استلام دفعة من العميل: عبد الله بن محمد الدوسري" },
];

const fmt = (n: number) => n.toLocaleString("ar-EG", { minimumFractionDigits: 2 });

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function VouchersPage() {
  const [search, setSearch]     = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo]     = useState("");
  const [perPage, setPerPage]   = useState("10");

  const filtered = VOUCHERS.filter(v => {
    const q = search.toLowerCase();
    return (
      q === "" ||
      v.id.toLowerCase().includes(q) ||
      v.party.includes(search) ||
      v.notes.includes(search)
    );
  });

  const itemsPerPage = parseInt(perPage, 10);
  const currentItems = filtered.slice(0, itemsPerPage);

  return (
    <div
      className="space-y-5 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500"
      dir="rtl"
    >
      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <span className="text-primary">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2" /><path d="M6 12h.01M18 12h.01" /></svg>
            </span>
            سندات القبض والصرف
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            عرض وتسجيل المدفوعات للموردين والتحصيلات من العملاء والقيود المالية المرتبطة بالحسابات البنكية والصندوق
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Date filter bar */}
          <div className="flex items-center bg-bg3 border border-border rounded-xl p-1.5 px-4 text-sm font-semibold shadow-inner gap-2">
            <CalendarDays size={15} className="text-muted-foreground" />
            <span className="text-muted-foreground">الفترة:</span>
            <span className="text-primary cursor-pointer hover:underline font-bold">تصفية سريعة</span>
            <span className="text-border">|</span>
            <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)}
              className="bg-transparent text-xs font-bold text-foreground focus:outline-none w-28" />
            <ArrowLeftRight size={13} className="text-muted-foreground" />
            <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)}
              className="bg-transparent text-xs font-bold text-foreground focus:outline-none w-28" />
          </div>

          <button className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-amber-500/25 hover:-translate-y-0.5 transition-all">
            <ArrowUpFromLine size={16} strokeWidth={3} />
            تسجيل سند صرف (مورد)
          </button>
          
          <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/25 hover:-translate-y-0.5 transition-all">
            <ArrowDownToLine size={16} strokeWidth={3} />
            تسجيل سند قبض (من عميل)
          </button>
        </div>
      </div>

      {/* ── Table Container ────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">

        {/* Toolbar */}
        <div className="px-5 py-4 border-b border-border flex justify-between items-center bg-bg3/20 flex-wrap gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
            <span>entries per page</span>
            <select
              value={perPage}
              onChange={e => setPerPage(e.target.value)}
              className="bg-bg3/50 border border-border rounded-lg px-2 py-1.5 text-xs font-bold text-foreground focus:outline-none"
            >
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-muted-foreground">Search:</span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-bg3/50 border border-border rounded-lg px-3 py-1.5 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary w-56"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-right text-sm">
            <thead className="bg-bg3/40 border-b border-border">
              <tr>
                {[
                  "رقم السند",
                  "نوع السند",
                  "المستفيد / الجهة",
                  "طريقة الدفع",
                  "التاريخ",
                  "المبلغ",
                  "البيان / ملاحظات",
                  "العمليات",
                ].map(h => (
                  <th key={h} className="px-5 py-4 text-xs font-black text-muted-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {currentItems.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-14 text-center text-muted-foreground font-semibold">
                    لا توجد سندات مسجلة مطابقة للبحث
                  </td>
                </tr>
              ) : (
                currentItems.map(v => (
                  <tr key={v.id} className="hover:bg-bg3/20 transition-colors group">
                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-foreground whitespace-nowrap">
                      {v.id}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center justify-center px-2 py-0.5 rounded border text-[10px] font-black ${
                        v.type === "سند قبض" 
                          ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" 
                          : "bg-amber-500/10 text-amber-500 border-amber-500/20"
                      }`}>
                        {v.type}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-bold text-foreground">
                      {v.party}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold text-muted-foreground whitespace-nowrap">
                      {v.method}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold text-muted-foreground whitespace-nowrap" dir="ltr">
                      {v.date}
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <span className={`font-black ${v.type === "سند قبض" ? "text-emerald-500" : "text-amber-500"}`}>
                        {v.type === "سند قبض" ? "+" : "-"}{fmt(v.amount)}
                      </span>
                      <span className="text-[10px] text-muted-foreground mr-1 font-bold">ج.م</span>
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold text-muted-foreground truncate max-w-[200px]">
                      {v.notes}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5 opacity-50 group-hover:opacity-100 transition-opacity">
                        <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-red-500/10 hover:text-red-500 flex items-center justify-center transition-colors text-muted-foreground" title="حذف">
                          <Trash2 size={13} />
                        </button>
                        <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-blue-500/10 hover:text-blue-500 flex items-center justify-center transition-colors text-muted-foreground" title="عرض السند">
                          <Eye size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer / Pagination */}
        <div className="p-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-bold text-muted-foreground bg-bg3/10">
          <span>
            Showing 1 to {currentItems.length} of {filtered.length} entries
          </span>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">
              «
            </button>
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">
              ‹
            </button>
            <button className="px-3 py-1.5 rounded-lg bg-primary text-white shadow-sm shadow-primary/30 font-black">
              1
            </button>
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">
              ›
            </button>
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">
              »
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
