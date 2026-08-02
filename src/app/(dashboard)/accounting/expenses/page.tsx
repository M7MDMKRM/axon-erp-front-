"use client";

import { useState } from "react";
import {
  ReceiptText, Plus, Search, CalendarDays, ArrowLeftRight, Trash2, Edit, Eye,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Expense {
  id: string;
  category: string;
  account: string;
  date: string;
  amount: number;
  description: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const EXPENSES: Expense[] = [
  { id: "EXP-20260407-0001", category: "رواتب وأجور الموظفين", account: "النقدية", date: "2026-04-07", amount: 4818.00, description: "سداد قيمة مصروف: رواتب وأجور الموظفين" },
  { id: "EXP-20260414-0002", category: "دعاية وإعلان وتسويق", account: "البنك", date: "2026-04-14", amount: 335.00, description: "سداد قيمة مصروف: دعاية وإعلان وتسويق" },
  { id: "EXP-20260421-0003", category: "دعاية وإعلان وتسويق", account: "النقدية", date: "2026-04-21", amount: 278.00, description: "سداد قيمة مصروف: دعاية وإعلان وتسويق" },
  { id: "EXP-20260428-0004", category: "مصروفات تشغيلية", account: "البنك", date: "2026-04-28", amount: 68.00, description: "سداد قيمة مصروف: مصروفات تشغيلية" },
  { id: "EXP-20260507-0005", category: "مصاريف شحن ونقل وتوصيل", account: "النقدية", date: "2026-05-07", amount: 429.00, description: "سداد قيمة مصروف: مصاريف شحن ونقل وتوصيل" },
  { id: "EXP-20260514-0006", category: "دعاية وإعلان وتسويق", account: "البنك", date: "2026-05-14", amount: 118.00, description: "سداد قيمة مصروف: دعاية وإعلان وتسويق" },
  { id: "EXP-20260521-0007", category: "رواتب وأجور الموظفين", account: "النقدية", date: "2026-05-21", amount: 3624.00, description: "سداد قيمة مصروف: رواتب وأجور الموظفين" },
  { id: "EXP-20260528-0008", category: "رواتب وأجور الموظفين", account: "البنك", date: "2026-05-28", amount: 3722.00, description: "سداد قيمة مصروف: رواتب وأجور الموظفين" },
  { id: "EXP-20260607-0009", category: "دعاية وإعلان وتسويق", account: "النقدية", date: "2026-06-07", amount: 383.00, description: "سداد قيمة مصروف: دعاية وإعلان وتسويق" },
  { id: "EXP-20260614-0010", category: "دعاية وإعلان وتسويق", account: "البنك", date: "2026-06-14", amount: 358.00, description: "سداد قيمة مصروف: دعاية وإعلان وتسويق" },
  { id: "EXP-20260621-0011", category: "صيانة وإصلاحات", account: "النقدية", date: "2026-06-21", amount: 500.00, description: "سداد قيمة مصروف: صيانة وإصلاحات" },
];

const fmt = (n: number) => n.toLocaleString("ar-EG", { minimumFractionDigits: 2 });

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ExpensesPage() {
  const [search, setSearch]     = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo]     = useState("");
  const [perPage, setPerPage]   = useState("10");

  const filtered = EXPENSES.filter(e => {
    const q = search.toLowerCase();
    return (
      q === "" ||
      e.id.toLowerCase().includes(q) ||
      e.category.includes(search) ||
      e.description.includes(search)
    );
  });

  // Calculate items for current page (mocking pagination visually)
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
            <ReceiptText size={22} className="text-primary" />
            إدارة المصروفات
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            عرض وتسجيل المصروفات الإدارية والعمومية وتفاصيل سدادها من الصندوق والبنك والقيود المرتبطة بها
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

          <button className="flex items-center gap-2 bg-primary hover:bg-red-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
            <Plus size={16} strokeWidth={3} />
            تسجيل مصروف جديد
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
                  "رقم المستند",
                  "فئة المصروف",
                  "الدفع من حساب",
                  "التاريخ",
                  "المبلغ",
                  "البيان / الوصف",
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
                  <td colSpan={7} className="px-4 py-14 text-center text-muted-foreground font-semibold">
                    لا توجد مصروفات مسجلة مطابقة للبحث
                  </td>
                </tr>
              ) : (
                currentItems.map(exp => (
                  <tr key={exp.id} className="hover:bg-bg3/20 transition-colors group">
                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-foreground whitespace-nowrap">
                      {exp.id}
                    </td>
                    <td className="px-5 py-3.5 font-bold text-foreground">
                      {exp.category}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold text-muted-foreground">
                      {exp.account}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold text-muted-foreground whitespace-nowrap" dir="ltr">
                      {exp.date}
                    </td>
                    <td className="px-5 py-3.5 font-black text-foreground whitespace-nowrap">
                      {fmt(exp.amount)} <span className="text-[10px] text-muted-foreground">ج.م</span>
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold text-muted-foreground truncate max-w-[200px]">
                      {exp.description}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5 opacity-50 group-hover:opacity-100 transition-opacity">
                        <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-red-500/10 hover:text-red-500 flex items-center justify-center transition-colors text-muted-foreground" title="حذف">
                          <Trash2 size={13} />
                        </button>
                        <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-amber-500/10 hover:text-amber-500 flex items-center justify-center transition-colors text-muted-foreground" title="تعديل">
                          <Edit size={13} />
                        </button>
                        <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-blue-500/10 hover:text-blue-500 flex items-center justify-center transition-colors text-muted-foreground" title="عرض">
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
