"use client";

import { useState } from "react";
import {
  TrendingUp, CalendarDays, ArrowLeftRight, Printer, Filter, RotateCcw, ChevronDown,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface PLAccount {
  id: string;
  code: string;
  name: string;
  balance: number;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (n: number) => {
  if (n === 0) return "0.00";
  const isNeg = n < 0;
  const abs = Math.abs(n).toLocaleString("ar-EG", { minimumFractionDigits: 2 });
  return isNeg ? `${abs}-` : abs;
};

// ─── Mock Data ────────────────────────────────────────────────────────────────
const REVENUES: PLAccount[] = [
  { id: "1", code: "4001", name: "إيرادات مبيعات البضائع التجارية", balance: 1765.00 },
  { id: "2", code: "4002", name: "إيرادات مبيعات نقاط البيع", balance: 0.00 },
  { id: "3", code: "4003", name: "إيرادات خدمات صيانة الأجهزة والتشخيص", balance: 0.00 },
  { id: "4", code: "4200", name: "إيرادات خدمات الصيانة", balance: 0.00 },
];

const COGS: PLAccount[] = [
  { id: "5", code: "5001", name: "تكلفة مبيعات البضائع التجارية", balance: 1120.00 },
  { id: "6", code: "5002", name: "تكلفة قطع غيار الصيانة المستهلكة", balance: 0.00 },
  { id: "7", code: "5003", name: "خسائر وتالف بضاعة المخازن", balance: 0.00 },
];

const EXPENSES: PLAccount[] = [
  { id: "8",  code: "5100", name: "خسائر وتالف المخزون", balance: 0.00 },
  { id: "9",  code: "6001", name: "مصروف رواتب وأجور الموظفين الأساسية", balance: 0.00 },
  { id: "10", code: "6002", name: "مصروف بدلات وانتقالات وسكن الموظفين", balance: 0.00 },
  { id: "11", code: "6003", name: "مصروف مساهمة التأمينات الاجتماعية للشركة", balance: 0.00 },
  { id: "12", code: "6004", name: "مصروف إيجارات مستودعات ومعارض", balance: 0.00 },
  { id: "13", code: "6005", name: "مصروف مياه وإنارة وكهرباء", balance: 0.00 },
  { id: "14", code: "6006", name: "مصروف تسويق وإعلانات", balance: 0.00 },
  { id: "15", code: "6100", name: "حساب اختبار الرواتب - 6100", balance: 0.00 },
];

// ─── Section Component ────────────────────────────────────────────────────────
function PLSection({
  title,
  accounts,
  totalLabel,
  total,
  colorClass,
}: {
  title: string;
  accounts: PLAccount[];
  totalLabel: string;
  total: number;
  colorClass: string;
}) {
  return (
    <div className="mb-8">
      <h2 className={`font-black text-sm mb-3 px-2 border-r-4 ${colorClass}`}>
        {title}
      </h2>
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-right text-sm">
          <thead className="bg-bg3/40 border-b border-border">
            <tr>
              <th className="px-5 py-3 text-xs font-black text-muted-foreground w-1/2">اسم الحساب المالي</th>
              <th className="px-5 py-3 text-xs font-black text-muted-foreground w-1/4">الكود</th>
              <th className="px-5 py-3 text-xs font-black text-muted-foreground w-1/4">الرصيد (ج.م)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {accounts.map(acc => (
              <tr key={acc.id} className="hover:bg-bg3/20 transition-colors">
                <td className="px-5 py-2.5 font-bold text-foreground relative pl-4">
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-border" />
                  <span className="pr-3">{acc.name}</span>
                </td>
                <td className="px-5 py-2.5 font-mono text-xs font-bold text-muted-foreground">
                  {acc.code}
                </td>
                <td className="px-5 py-2.5 font-black text-foreground">
                  {fmt(acc.balance)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-bg3/20 border-t border-border">
            <tr>
              <td colSpan={2} className="px-5 py-3 font-black text-foreground text-xs">
                {totalLabel}
              </td>
              <td className="px-5 py-3 font-black text-foreground text-sm">
                {fmt(total)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ProfitAndLossPage() {
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo]     = useState("");
  const [warehouse, setWarehouse] = useState("all");

  const totalRev  = REVENUES.reduce((sum, a) => sum + a.balance, 0);
  const totalCogs = COGS.reduce((sum, a) => sum + a.balance, 0);
  const grossProfit = totalRev - totalCogs;
  const totalExp  = EXPENSES.reduce((sum, a) => sum + a.balance, 0);
  const netIncome = grossProfit - totalExp;

  const isNetProfit = netIncome >= 0;

  return (
    <div
      className="space-y-5 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500"
      dir="rtl"
    >
      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <TrendingUp size={22} className="text-primary" />
            قائمة الأرباح والخسائر{" "}
            <span className="text-muted-foreground font-bold text-base">(Profit & Loss)</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            تقرير تفصيلي لبيان الدخل والمصروفات وحساب نتيجة أعمال الشركة خلال فترة مالية محددة
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center bg-bg3 border border-border rounded-xl p-1.5 px-4 text-sm font-semibold shadow-inner gap-2">
            <CalendarDays size={15} className="text-muted-foreground" />
            <span className="text-primary cursor-pointer hover:underline font-bold">تصفية سريعة</span>
            <span className="text-border">|</span>
            <span className="text-muted-foreground cursor-pointer hover:text-foreground">من تاريخ</span>
            <ArrowLeftRight size={13} className="text-muted-foreground" />
            <span className="text-muted-foreground cursor-pointer hover:text-foreground">إلى تاريخ</span>
          </div>
          <button className="flex items-center gap-2 bg-card hover:bg-bg3 text-foreground border border-border px-4 py-2.5 rounded-xl text-sm font-bold transition-all">
            <Printer size={15} /> طباعة القائمة
          </button>
        </div>
      </div>

      {/* ── Filters Bar ────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl p-4 shadow-sm flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1 space-y-1.5 w-full">
          <label className="text-xs font-black text-muted-foreground">تاريخ البداية</label>
          <input
            type="date"
            value={dateFrom}
            onChange={e => setDateFrom(e.target.value)}
            className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="flex-1 space-y-1.5 w-full">
          <label className="text-xs font-black text-muted-foreground">تاريخ النهاية</label>
          <input
            type="date"
            value={dateTo}
            onChange={e => setDateTo(e.target.value)}
            className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="flex-1 space-y-1.5 w-full">
          <label className="text-xs font-black text-muted-foreground">المستودع / الفرع</label>
          <div className="relative">
            <select
              value={warehouse}
              onChange={e => setWarehouse(e.target.value)}
              className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none"
            >
              <option value="all">جميع المستودعات</option>
              <option value="main">المستودع الرئيسي</option>
              <option value="branch1">فرع الدمام</option>
            </select>
            <ChevronDown size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          </div>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/20 transition-all">
            <Filter size={15} /> تطبيق التصفية
          </button>
          <button className="flex items-center justify-center gap-2 bg-bg3 hover:bg-border border border-border px-4 py-2.5 rounded-xl text-sm font-bold text-foreground transition-all">
            <RotateCcw size={15} /> إعادة تعيين
          </button>
        </div>
      </div>

      {/* ── P&L Statement ──────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
        
        {/* 1. Revenues */}
        <PLSection
          title="أولاً: الإيرادات التشغيلية"
          accounts={REVENUES}
          totalLabel="إجمالي الإيرادات التشغيلية"
          total={totalRev}
          colorClass="border-emerald-500 text-emerald-600 dark:text-emerald-500"
        />

        {/* 2. COGS */}
        <PLSection
          title="ثانياً: تكلفة المبيعات والنشاط"
          accounts={COGS}
          totalLabel="إجمالي تكلفة المبيعات والنشاط"
          total={totalCogs}
          colorClass="border-amber-500 text-amber-600 dark:text-amber-500"
        />

        {/* Gross Profit Bar */}
        <div className={`mb-8 border rounded-2xl p-5 flex items-center justify-between shadow-sm ${
          grossProfit >= 0
            ? "bg-emerald-500/10 border-emerald-500/30"
            : "bg-red-500/10 border-red-500/30"
        }`}>
          <div>
            <p className="text-xs font-bold text-muted-foreground mb-1">النتيجة بعد النشاط الرئيسي</p>
            <h3 className={`text-lg font-black ${grossProfit >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
              ثالثاً: مجمل الربح (Gross Profit)
            </h3>
          </div>
          <div className="text-left">
            <span className="text-2xl font-black text-foreground">
              {fmt(grossProfit)}
            </span>
            <span className="text-xs font-bold text-muted-foreground mr-1">ج.م</span>
          </div>
        </div>

        {/* 3. Expenses */}
        <PLSection
          title="رابعاً: المصروفات العمومية والإدارية والتسويق"
          accounts={EXPENSES}
          totalLabel="إجمالي المصروفات التشغيلية"
          total={totalExp}
          colorClass="border-red-500 text-red-600 dark:text-red-500"
        />

        {/* Net Income Bar */}
        <div className={`border-2 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-md ${
          isNetProfit
            ? "bg-emerald-500/10 border-emerald-500/40"
            : "bg-red-500/10 border-red-500/40"
        }`}>
          <div>
            <p className="text-xs font-bold text-muted-foreground mb-1">النتيجة النهائية لأعمال الفترة</p>
            <h3 className={`text-xl font-black ${isNetProfit ? "text-emerald-600 dark:text-emerald-500" : "text-red-600 dark:text-red-500"}`}>
              خامساً: {isNetProfit ? "صافي الربح" : "صافي الخسارة"} للنشاط (Net Income)
            </h3>
          </div>
          <div className="text-left bg-card px-6 py-3 rounded-xl border shadow-inner">
            <span className="text-3xl font-black text-foreground">
              {fmt(Math.abs(netIncome))}
            </span>
            <span className="text-sm font-bold text-muted-foreground mr-2">ج.م</span>
          </div>
        </div>

      </div>
    </div>
  );
}
