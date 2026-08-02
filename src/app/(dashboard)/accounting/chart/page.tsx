"use client";

import { useState } from "react";
import {
  Plus, CalendarDays, ArrowLeftRight,
  CircleDollarSign, ShieldAlert, BookOpen, TrendingUp, TrendingDown,
  Search, Edit, Trash2, FileText, ChevronDown, ChevronUp,
} from "lucide-react";

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (n: number) => {
  const isNeg = n < 0;
  const abs = Math.abs(n).toLocaleString("ar-EG", { minimumFractionDigits: 2 });
  return isNeg ? `${abs}-` : abs;
};

// ─── Types ────────────────────────────────────────────────────────────────────
interface Account {
  id: string;
  code: string;
  name: string;
  balance: number;
  isActive: boolean;
  isMain: boolean; // if true, it's a parent account, else it's a sub-account (e.g., has a dash or is nested)
}

interface AccountGroup {
  id: string;
  title: string;
  icon: React.ReactNode;
  totalBalance: number;
  accounts: Account[];
  colorClass: string;
  bgClass: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const GROUPS: AccountGroup[] = [
  {
    id: "assets",
    title: "الأصول",
    icon: <CircleDollarSign size={20} />,
    totalBalance: 408068.50,
    colorClass: "text-emerald-500",
    bgClass: "bg-emerald-500/10",
    accounts: [
      { id: "1", code: "1000", name: "النقدية", balance: 162389.00, isActive: true, isMain: true },
      { id: "2", code: "1001", name: "صندوق المعرض الرئيسي", balance: 6640.00, isActive: true, isMain: false },
      { id: "3", code: "1002", name: "صندوق مبيعات نقاط البيع", balance: 0.00, isActive: true, isMain: false },
      { id: "4", code: "1100", name: "البنك", balance: 133924.39, isActive: true, isMain: true },
      { id: "5", code: "1101", name: "البنك الأهلي المصري", balance: 0.00, isActive: true, isMain: false },
      { id: "6", code: "1102", name: "بنك مصر", balance: 0.00, isActive: true, isMain: false },
      { id: "7", code: "1200", name: "المخزون", balance: 97740.00, isActive: true, isMain: true },
      { id: "8", code: "1201", name: "مستودع البضاعة الرئيسي", balance: -8220.00, isActive: true, isMain: false },
      { id: "9", code: "1202", name: "مستودع قطع غيار الصيانة", balance: 0.00, isActive: true, isMain: false },
      { id: "10", code: "1300", name: "ضريبة الشراء ورسم المدخلات", balance: 52800.00, isActive: true, isMain: true },
    ],
  },
  {
    id: "liabilities",
    title: "الخصوم (الالتزامات)",
    icon: <ShieldAlert size={20} />,
    totalBalance: 439231.81,
    colorClass: "text-red-500",
    bgClass: "bg-red-500/10",
    accounts: [
      { id: "11", code: "2000", name: "الموردون (حسابات الدائنين)", balance: 0.00, isActive: true, isMain: true },
      { id: "12", code: "2001", name: "ذمم الموردين التجاريين", balance: 0.00, isActive: true, isMain: false },
      { id: "13", code: "2100", name: "ضريبة المبيعات المستحقة", balance: 56211.50, isActive: true, isMain: true },
      { id: "14", code: "2101", name: "ضريبة مخرجات مبيعات مستحقة", balance: 800.80, isActive: true, isMain: false },
      { id: "15", code: "2200", name: "رواتب وأجور مستحقة", balance: 363454.29, isActive: true, isMain: true },
      { id: "16", code: "2201", name: "رواتب وأجور مستحقة للموظفين", balance: 127756.00, isActive: true, isMain: false },
      { id: "17", code: "2202", name: "تأمينات اجتماعية مستحقة للهيئة", balance: 3520.00, isActive: true, isMain: false },
      { id: "18", code: "2203", name: "ضرائب كسب عمل مستقطعة مستحقة", balance: 6724.00, isActive: true, isMain: false },
      { id: "19", code: "2300", name: "حساب احتجاز الرواتب - 2300", balance: 7700.00, isActive: true, isMain: true },
      { id: "20", code: "2400", name: "حساب احتجاز الرواتب - 2400", balance: 11866.02, isActive: true, isMain: true },
    ],
  },
  {
    id: "equity",
    title: "حقوق الملكية",
    icon: <BookOpen size={20} />,
    totalBalance: 0.00,
    colorClass: "text-amber-500",
    bgClass: "bg-amber-500/10",
    accounts: [
      { id: "21", code: "31000", name: "رأس مال المنشأة المعتمد", balance: 0.00, isActive: true, isMain: true },
      { id: "22", code: "32000", name: "الأرباح المحتجزة والمرحلة", balance: 0.00, isActive: true, isMain: true },
      { id: "23", code: "33000", name: "جاري الشركاء المساهمين", balance: 0.00, isActive: true, isMain: true },
      { id: "24", code: "7000", name: "حقوق الملكية - رأس المال", balance: 0.00, isActive: true, isMain: true },
      { id: "25", code: "7000-1", name: "رأس مال الشريك: المهندس أحمد البنا", balance: 150000.00, isActive: true, isMain: false },
      { id: "26", code: "7000-2", name: "رأس مال الشريك: الأستاذ خالد الفارس", balance: 100000.00, isActive: true, isMain: false },
      { id: "27", code: "8000", name: "جاري الشركاء", balance: 0.00, isActive: true, isMain: true },
      { id: "28", code: "8000-1", name: "جاري الشريك: المهندس أحمد البنا", balance: -4000.00, isActive: true, isMain: false },
      { id: "29", code: "8000-2", name: "جاري الشريك: الأستاذ خالد الفارس", balance: -3000.00, isActive: true, isMain: false },
    ],
  },
  {
    id: "revenue",
    title: "الإيرادات",
    icon: <TrendingUp size={20} />,
    totalBalance: 377404.00,
    colorClass: "text-blue-500",
    bgClass: "bg-blue-500/10",
    accounts: [
      { id: "30", code: "4000", name: "إيرادات المبيعات", balance: 376904.00, isActive: true, isMain: true },
      { id: "31", code: "4001", name: "إيرادات مبيعات البضائع التجارية", balance: 5786.00, isActive: true, isMain: false },
      { id: "32", code: "4002", name: "إيرادات مبيعات نقاط البيع", balance: 0.00, isActive: true, isMain: false },
      { id: "33", code: "4003", name: "إيرادات خدمات صيانة الأجهزة والتشخيص", balance: 2000.00, isActive: true, isMain: false },
      { id: "34", code: "4200", name: "إيرادات خدمات الصيانة", balance: 500.00, isActive: true, isMain: true },
    ],
  },
  {
    id: "expenses",
    title: "المصروفات",
    icon: <TrendingDown size={20} />,
    totalBalance: 651437.31,
    colorClass: "text-primary",
    bgClass: "bg-primary/10",
    accounts: [
      { id: "35", code: "5000", name: "تكلفة البضاعة المباعة", balance: 253810.00, isActive: true, isMain: true },
      { id: "36", code: "5001", name: "تكلفة مبيعات البضائع التجارية", balance: 5520.00, isActive: true, isMain: false },
      { id: "37", code: "5002", name: "تكلفة قطع غيار الصيانة المستهلكة", balance: 0.00, isActive: true, isMain: false },
      { id: "38", code: "5003", name: "خسائر وتالف بضاعة المخازن", balance: 2700.00, isActive: true, isMain: false },
      { id: "39", code: "5100", name: "خسائر وتالف المخزون", balance: 450.00, isActive: true, isMain: true },
      { id: "40", code: "6000", name: "المصروفات العمومية والإدارية", balance: 162157.00, isActive: true, isMain: true },
      { id: "41", code: "6001", name: "مصروف رواتب وأجور الموظفين الأساسية", balance: 138000.00, isActive: true, isMain: false },
      { id: "42", code: "6002", name: "مصروف بدلات وانتقالات وسكن الموظفين", balance: 0.00, isActive: true, isMain: false },
      { id: "43", code: "6003", name: "مصروف مساهمة التأمينات الاجتماعية للشركة", balance: 0.00, isActive: true, isMain: false },
      { id: "44", code: "6004", name: "مصروف إيجارات مستودعات ومعارض", balance: 0.00, isActive: true, isMain: false },
    ],
  },
];

// ─── Group Component ──────────────────────────────────────────────────────────
function AccountGroupSection({ group }: { group: AccountGroup }) {
  const [expanded, setExpanded] = useState(true);
  const [search, setSearch]     = useState("");
  const [perPage, setPerPage]   = useState("10");

  const filtered = group.accounts.filter(a =>
    search === "" ||
    a.name.includes(search) ||
    a.code.includes(search)
  );

  return (
    <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden mb-6">
      {/* Group Header */}
      <div
        className="px-5 py-4 border-b border-border bg-bg3/20 flex items-center justify-between cursor-pointer select-none"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg ${group.bgClass} flex items-center justify-center shrink-0`}>
            <span className={group.colorClass}>{group.icon}</span>
          </div>
          <h2 className="font-black text-foreground text-sm flex items-center gap-2">
            {group.title}
            <span className="text-muted-foreground text-xs">({group.accounts.length} حساب)</span>
          </h2>
        </div>
        <div className="text-muted-foreground">
          {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </div>

      {/* Expanded Content */}
      <div className={`transition-all duration-300 ${expanded ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0 overflow-hidden"}`}>
        
        {/* Toolbar */}
        <div className="px-5 py-3 border-b border-border flex justify-between items-center flex-wrap gap-3">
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
              className="bg-bg3/50 border border-border rounded-lg px-3 py-1.5 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary w-48"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="bg-bg3/40 border-b border-border">
              <tr>
                <th className="px-5 py-3 text-xs font-black text-muted-foreground w-32">رمز الحساب</th>
                <th className="px-5 py-3 text-xs font-black text-muted-foreground">اسم الحساب</th>
                <th className="px-5 py-3 text-xs font-black text-muted-foreground w-40">الرصيد الحالي</th>
                <th className="px-5 py-3 text-xs font-black text-muted-foreground w-24">الحالة</th>
                <th className="px-5 py-3 text-xs font-black text-muted-foreground w-28">العمليات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(acc => (
                <tr key={acc.id} className="hover:bg-bg3/20 transition-colors group">
                  <td className="px-5 py-3 font-mono text-xs font-black text-foreground">
                    {acc.code}
                  </td>
                  <td className="px-5 py-3">
                    <span className={`text-sm ${acc.isMain ? "font-black text-foreground" : "font-bold text-muted-foreground pr-4 relative before:content-[''] before:absolute before:right-0 before:top-1/2 before:w-2.5 before:h-px before:bg-border"}`}>
                      {acc.name}
                    </span>
                  </td>
                  <td className="px-5 py-3 font-black text-foreground">
                    {fmt(acc.balance)}
                  </td>
                  <td className="px-5 py-3">
                    <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-500 text-[10px] font-black">
                      {acc.isActive ? "نشط" : "غير نشط"}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1 opacity-70 group-hover:opacity-100 transition-opacity">
                      <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-amber-500/10 hover:text-amber-500 flex items-center justify-center transition-colors text-muted-foreground" title="تعديل">
                        <Edit size={13} />
                      </button>
                      <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-colors text-muted-foreground" title="حذف">
                        <Trash2 size={13} />
                      </button>
                      <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-blue-500/10 hover:text-blue-500 flex items-center justify-center transition-colors text-muted-foreground" title="كشف حساب">
                        <FileText size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer / Total */}
        <div className="px-5 py-4 border-t border-border bg-bg3/10 flex items-center justify-between">
          <p className="text-xs font-bold text-muted-foreground">
            Showing 1 to {filtered.length} of {group.accounts.length} entries
          </p>
          <div className="flex flex-col items-end gap-1">
            <span className="text-xs font-black text-foreground">إجمالي {group.title} (المبلغ الرئيسي)</span>
            <span className={`text-base font-black border-b-2 pb-1 ${group.colorClass} border-current`}>
              {fmt(group.totalBalance)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ChartOfAccountsPage() {
  return (
    <div
      className="space-y-6 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500"
      dir="rtl"
    >
      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <BookOpen size={22} className="text-primary" />
            شجرة الحسابات المالية
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            تنظيم شجرة الحسابات ودليل الحسابات للشركة ومتابعة الأرصدة الافتتاحية والجارية لكل بند مالي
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
          <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/20 hover:-translate-y-0.5 transition-all">
            <Plus size={16} strokeWidth={3} />
            إضافة حساب مالي جديد
          </button>
        </div>
      </div>

      {/* ── Summary Stats Row ─────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {GROUPS.map((g) => (
          <div
            key={g.id}
            className="bg-card border border-border rounded-2xl p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow"
          >
            <div className={`w-10 h-10 rounded-xl ${g.bgClass} flex items-center justify-center shrink-0`}>
              <span className={g.colorClass}>{g.icon}</span>
            </div>
            <div className="text-left flex-1 min-w-0 pr-3">
              <p className="text-[10px] font-bold text-muted-foreground truncate">{g.title}</p>
              <p className="text-sm font-black text-foreground mt-0.5 truncate">
                {fmt(g.totalBalance)} <span className="text-[9px] font-semibold text-muted-foreground">ج.م</span>
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Main Content: Chart Sections ──────────────────────── */}
      <div className="space-y-6">
        {GROUPS.map((group) => (
          <AccountGroupSection key={group.id} group={group} />
        ))}
      </div>
    </div>
  );
}
