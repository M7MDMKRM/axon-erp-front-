"use client";

import { useState } from "react";
import {
  Scale, CalendarDays, ArrowLeftRight, Printer, RotateCcw, Filter, ChevronDown,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type AccountType = "أصل" | "التزام" | "حقوق ملكية" | "إيراد" | "مصروف";

interface TrialAccount {
  id: string;
  code: string;
  name: string;
  type: AccountType;
  debit: number;
  credit: number;
  balance: number;
  isMain: boolean;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (n: number) => {
  if (n === 0) return "-";
  const isNeg = n < 0;
  const abs = Math.abs(n).toLocaleString("ar-EG", { minimumFractionDigits: 2 });
  return isNeg ? `${abs}-` : abs;
};

// ─── Mock Data ────────────────────────────────────────────────────────────────
const ACCOUNTS: TrialAccount[] = [
  { id: "1",  code: "1000",   name: "النقدية",                             type: "أصل", debit: 174357.88, credit: 17711.00,  balance: 156646.88, isMain: true },
  { id: "2",  code: "1001",   name: "صندوق المعرض الرئيسي",                type: "أصل", debit: 3115.00,   credit: 1150.00,   balance: 1965.00,   isMain: false },
  { id: "3",  code: "1002",   name: "صندوق مبيعات نقاط البيع",             type: "أصل", debit: 0,         credit: 0,         balance: 0,         isMain: false },
  { id: "4",  code: "1100",   name: "البنك",                               type: "أصل", debit: 543323.39, credit: 409399.00, balance: 133924.39, isMain: true },
  { id: "5",  code: "1101",   name: "البنك الأهلي المصري",                 type: "أصل", debit: 0,         credit: 0,         balance: 0,         isMain: false },
  { id: "6",  code: "1102",   name: "بنك مصر",                             type: "أصل", debit: 0,         credit: 0,         balance: 0,         isMain: false },
  { id: "7",  code: "1200",   name: "المخزون",                             type: "أصل", debit: 352760.00, credit: 246020.00, balance: 106740.00, isMain: true },
  { id: "8",  code: "1201",   name: "مستودع البضاعة الرئيسي",              type: "أصل", debit: 780.00,    credit: 2000.00,   balance: -1220.00,  isMain: false },
  { id: "9",  code: "1202",   name: "مستودع قطع غيار الصيانة",             type: "أصل", debit: 0,         credit: 0,         balance: 0,         isMain: false },
  { id: "10", code: "1300",   name: "ضريبة الشراء ورسم المدخلات",          type: "أصل", debit: 52000.00,  credit: 0,         balance: 52000.00,  isMain: true },
  { id: "11", code: "1301",   name: "ضريبة مدخلات مشتريات سابقة",          type: "أصل", debit: 0,         credit: 0,         balance: 0,         isMain: false },
  { id: "12", code: "2000",   name: "الموردون (حسابات الدائنين)",          type: "التزام", debit: 486500.00, credit: 486500.00, balance: 0,         isMain: true },
  { id: "13", code: "2001",   name: "ذمم الموردين التجاريين",              type: "التزام", debit: 0,         credit: 0,         balance: 0,         isMain: false },
  { id: "14", code: "2100",   name: "ضريبة المبيعات المستحقة",             type: "التزام", debit: 0,         credit: 55151.70,  balance: -55151.70, isMain: true },
  { id: "15", code: "2101",   name: "ضريبة مخرجات مبيعات مستحقة",          type: "التزام", debit: 0,         credit: 0,         balance: 0,         isMain: false },
  { id: "16", code: "2200",   name: "رواتب وأجور مستحقة",                  type: "التزام", debit: 0,         credit: 0,         balance: 0,         isMain: true },
  { id: "17", code: "2201",   name: "رواتب وأجور مستحقة للموظفين",         type: "التزام", debit: 0,         credit: 0,         balance: 0,         isMain: false },
  { id: "18", code: "3000",   name: "العملاء (حسابات المدينين)",           type: "أصل", debit: 422235.70, credit: 404542.10, balance: 17693.60,  isMain: true },
  { id: "19", code: "31000",  name: "رأس مال المنشأة المعتمد",             type: "حقوق ملكية", debit: 0,         credit: 0,         balance: 0,         isMain: true },
  { id: "20", code: "32000",  name: "الأرباح المحتجزة والمرحلة",           type: "حقوق ملكية", debit: 0,         credit: 0,         balance: 0,         isMain: true },
  { id: "21", code: "4000",   name: "إيرادات المبيعات",                    type: "إيراد", debit: 1152.00,   credit: 370857.00, balance: -369705.00,isMain: true },
  { id: "22", code: "4001",   name: "إيرادات مبيعات البضائع التجارية",     type: "إيراد", debit: 1152.00,   credit: 3117.00,   balance: -1965.00,  isMain: false },
  { id: "23", code: "4200",   name: "إيرادات خدمات الصيانة",               type: "إيراد", debit: 0,         credit: 0,         balance: 0,         isMain: true },
  { id: "24", code: "5000",   name: "تكلفة البضاعة المباعة",               type: "مصروف", debit: 266020.00, credit: 760.00,    balance: 265260.00, isMain: true },
  { id: "25", code: "5001",   name: "تكلفة مبيعات البضائع التجارية",       type: "مصروف", debit: 2000.00,   credit: 760.00,    balance: 1240.00,   isMain: false },
  { id: "26", code: "6000",   name: "المصروفات العمومية والإدارية",        type: "مصروف", debit: 14157.00,  credit: 0,         balance: 14157.00,  isMain: true },
  { id: "27", code: "7000",   name: "حقوق الملكية - رأس المال",            type: "حقوق ملكية", debit: 0,         credit: 250000.00, balance: -250000.00,isMain: true },
  { id: "28", code: "7000-1", name: "رأس مال الشريك: المهندس أحمد البنا",  type: "حقوق ملكية", debit: 0,         credit: 150000.00, balance: -150000.00,isMain: false },
  { id: "29", code: "7000-2", name: "رأس مال الشريك: الأستاذ خالد الفارس", type: "حقوق ملكية", debit: 0,         credit: 100000.00, balance: -100000.00,isMain: false },
  { id: "30", code: "8000",   name: "جاري الشركاء",                        type: "حقوق ملكية", debit: 8000.00,    credit: 0,         balance: 8000.00,   isMain: true },
  { id: "31", code: "8000-1", name: "جاري الشريك: المهندس أحمد البنا",     type: "حقوق ملكية", debit: 4000.00,    credit: 0,         balance: 4000.00,   isMain: false },
];

const TYPE_CONFIG: Record<AccountType, string> = {
  "أصل":         "bg-blue-500/10 text-blue-500 border-blue-500/20",
  "التزام":      "bg-amber-500/10 text-amber-500 border-amber-500/20",
  "حقوق ملكية":  "bg-purple-500/10 text-purple-500 border-purple-500/20",
  "إيراد":       "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  "مصروف":       "bg-red-500/10 text-red-500 border-red-500/20",
};

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function TrialBalancePage() {
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo]     = useState("");
  const [warehouse, setWarehouse] = useState("all");

  const totalDebit = ACCOUNTS.reduce((sum, acc) => sum + acc.debit, 0);
  const totalCredit = ACCOUNTS.reduce((sum, acc) => sum + acc.credit, 0);
  // Optional: The difference between all debits and all credits of leaf/main nodes. 
  // Normally trial balance should match. In the mock they might not match perfectly.
  const diff = Math.abs(totalDebit - totalCredit);

  return (
    <div
      className="space-y-5 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500"
      dir="rtl"
    >
      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <Scale size={22} className="text-primary" />
            ميزان المراجعة{" "}
            <span className="text-muted-foreground font-bold text-base">(Trial Balance)</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            استعراض الأرصدة والمجاميع للمحافظة على التوازن الحسابي في شجرة الحسابات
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
            <Printer size={15} /> طباعة ميزان المراجعة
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

      {/* ── Main Table ─────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="bg-bg3/40 border-b border-border">
              <tr>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground whitespace-nowrap">رمز الحساب</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground">اسم الحساب المالي</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground whitespace-nowrap">نوع الحساب</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground whitespace-nowrap w-36">مجموع المدين (ج.م)</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground whitespace-nowrap w-36">مجموع الدائن (ج.م)</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground whitespace-nowrap w-36">صافي الرصيد (ج.م)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {ACCOUNTS.map(acc => (
                <tr key={acc.id} className="hover:bg-bg3/20 transition-colors">
                  {/* Code */}
                  <td className="px-5 py-3 font-mono text-xs font-black text-foreground">
                    {acc.code}
                  </td>
                  {/* Name */}
                  <td className="px-5 py-3">
                    <span className={`text-sm ${acc.isMain ? "font-black text-foreground" : "font-bold text-muted-foreground pr-4 relative before:content-[''] before:absolute before:right-0 before:top-1/2 before:w-2.5 before:h-px before:bg-border"}`}>
                      {acc.name}
                    </span>
                  </td>
                  {/* Type Badge */}
                  <td className="px-5 py-3">
                    <span className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded border text-[10px] font-black ${TYPE_CONFIG[acc.type]}`}>
                      {acc.type}
                    </span>
                  </td>
                  {/* Debit */}
                  <td className="px-5 py-3 font-black text-foreground whitespace-nowrap">
                    {fmt(acc.debit)}
                  </td>
                  {/* Credit */}
                  <td className="px-5 py-3 font-black text-foreground whitespace-nowrap">
                    {fmt(acc.credit)}
                  </td>
                  {/* Balance */}
                  <td className="px-5 py-3 font-black text-primary whitespace-nowrap">
                    {fmt(acc.balance)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ── Footer Total Row ─────────────────────────────────── */}
        <div className="border-t-2 border-border bg-bg3/30 px-5 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="font-black text-foreground text-sm">
            إجمالي الأرصدة المدورة والمجاميع المتوازنة <span className="text-muted-foreground font-semibold text-xs">(حسابات فرعية تفصيلية)</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 md:gap-12">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-muted-foreground">إجمالي المدين</span>
              <span className="text-base font-black text-foreground mt-0.5">{fmt(totalDebit)}</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-muted-foreground">إجمالي الدائن</span>
              <span className="text-base font-black text-foreground mt-0.5">{fmt(totalCredit)}</span>
            </div>
            {/* Diff badge if unbalanced, normally should be 0 */}
            {diff > 0.01 && (
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold text-red-500">فروق الميزان</span>
                <span className="text-sm font-black text-white bg-red-500 px-2 py-0.5 rounded mt-0.5 shadow-sm shadow-red-500/20">
                  {fmt(diff)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
