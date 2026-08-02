"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Monitor, Clock, Lock, Unlock, CalendarDays,
  CheckCircle2, RotateCcw, ShoppingCart, Wallet,
  TrendingUp, ArrowDownRight, ChevronRight, User,
  Warehouse, Search
} from "lucide-react";

// ─── Mock Data ───────────────────────────────────────────────────────────────
const ACTIVE_SHIFTS = [
  {
    id: 436,
    status: "مفتوحة",
    branch: "المستودع الرئيسي",
    cashier: "المدير العام",
    openingBalance: 0.00,
    salesToDate: 1210.00,
    expenses: 0.00,
    netExpected: 0.00,
    openedAt: "07-01 16:21",
  },
];

const CLOSED_SHIFTS = [
  { id: 22, branch: "المستودع الرئيسي", cashier: "المدير العام", openingBalance: 0, totalSales: 423109.70, expenses: 1250.00, closingBalance: 421859.70, openedAt: "2026-06-29 09:00", closedAt: "2026-06-29 18:00" },
  { id: 21, branch: "المستودع الرئيسي", cashier: "المدير العام", openingBalance: 500, totalSales: 15200.00, expenses: 300.00, closingBalance: 15400.00, openedAt: "2026-06-28 09:15", closedAt: "2026-06-28 17:30" },
  { id: 20, branch: "المستودع الرئيسي", cashier: "المدير العام", openingBalance: 0, totalSales: 8750.00, expenses: 0.00, closingBalance: 8750.00, openedAt: "2026-06-27 08:45", closedAt: "2026-06-27 19:00" },
  { id: 19, branch: "المستودع الرئيسي", cashier: "المدير العام", openingBalance: 200, totalSales: 22100.00, expenses: 450.00, closingBalance: 21850.00, openedAt: "2026-06-26 09:00", closedAt: "2026-06-26 18:30" },
];

export default function ShiftsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"active" | "closed">("active");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [activeShifts, setActiveShifts] = useState(ACTIVE_SHIFTS);

  const closeShift = (id: number) => {
    setActiveShifts(prev => prev.filter(s => s.id !== id));
  };

  return (
    <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500" dir="rtl">

      {/* ── TOP BACK BUTTON ──────────────────────────────────────────── */}
      <div>
        <button
          onClick={() => router.push("/pos")}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white text-xs font-black rounded-xl transition-all shadow-md shadow-primary/20"
        >
          <Monitor size={15} />
          العودة لشاشة POS (الشاشة السريعة)
        </button>
      </div>

      {/* ── PAGE HEADER ──────────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
        <h1 className="text-2xl font-black text-foreground mb-1 text-right">إدارة وتقارير وردیات البيع</h1>
        <p className="text-sm text-muted-foreground font-semibold text-right">
          مراقبة الورديات النشطة وإغلاقها، اليومية، ومتابعة أرصدة الصندوق وأرصدة المبيعات السريعة
        </p>
      </div>

      {/* ── FILTERS ──────────────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3 justify-end">
          {/* Search Button */}
          <button className="flex items-center gap-2 px-5 py-2 bg-foreground/90 hover:bg-foreground text-background text-xs font-black rounded-xl transition-colors">
            <Search size={14} />
            تصفية
          </button>

          {/* Date To */}
          <div className="flex items-center gap-2 bg-bg1 border border-border rounded-xl px-3 py-2">
            <CalendarDays size={14} className="text-muted-foreground" />
            <input
              type="date"
              value={dateTo}
              onChange={e => setDateTo(e.target.value)}
              placeholder="mm/dd/yyyy"
              className="bg-transparent text-xs font-bold text-foreground focus:outline-none w-28"
            />
          </div>

          {/* Date From */}
          <div className="flex items-center gap-2 bg-bg1 border border-border rounded-xl px-3 py-2">
            <CalendarDays size={14} className="text-muted-foreground" />
            <input
              type="date"
              value={dateFrom}
              onChange={e => setDateFrom(e.target.value)}
              placeholder="mm/dd/yyyy"
              className="bg-transparent text-xs font-bold text-foreground focus:outline-none w-28"
            />
          </div>

          {/* Date Labels */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-muted-foreground">إلى تاريخ</span>
            <span className="text-xs font-bold text-muted-foreground">من تاريخ</span>
          </div>

          {/* Cashier Select */}
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold text-muted-foreground text-right">مسؤول الوردية (الكاشير)</span>
            <select className="appearance-none bg-bg1 border border-border rounded-xl px-4 py-2 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-right min-w-[160px]">
              <option>كل الكاشيرين</option>
              <option>المدير العام</option>
            </select>
          </div>

          {/* Warehouse Select */}
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold text-muted-foreground text-right">المستودع / الفرع</span>
            <select className="appearance-none bg-bg1 border border-border rounded-xl px-4 py-2 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-right min-w-[160px]">
              <option>كل المستودعات</option>
              <option>المستودع الرئيسي</option>
            </select>
          </div>
        </div>
      </div>

      {/* ── TABS ─────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-1 bg-bg1 border border-border rounded-xl p-1 w-fit">
        <button
          onClick={() => setActiveTab("active")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-black transition-all ${
            activeTab === "active"
              ? "bg-primary text-white shadow-md shadow-primary/20"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          الورديات النشطة (المفتوحة حالياً)
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-black ${
            activeTab === "active" ? "bg-white/20 text-white" : "bg-gray-200 dark:bg-white/10 text-gray-600 dark:text-gray-400"
          }`}>
            {activeShifts.length}
          </span>
        </button>
        <button
          onClick={() => setActiveTab("closed")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-black transition-all ${
            activeTab === "closed"
              ? "bg-card text-foreground shadow-sm border border-border"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          تقارير وتاريخ الورديات المغلقة
          <span className="bg-gray-200 dark:bg-white/10 text-gray-600 dark:text-gray-400 rounded-full px-2 py-0.5 text-[10px] font-black">
            {CLOSED_SHIFTS.length}
          </span>
        </button>
      </div>

      {/* ── ACTIVE SHIFTS ────────────────────────────────────────────── */}
      {activeTab === "active" && (
        <div className="space-y-4">
          {activeShifts.length === 0 && (
            <div className="bg-card border border-border rounded-2xl p-16 shadow-sm flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-bg3 flex items-center justify-center mb-4">
                <CheckCircle2 size={32} className="text-primary" />
              </div>
              <h2 className="text-lg font-bold text-foreground mb-1">لا توجد ورديات نشطة حالياً</h2>
              <p className="text-sm text-muted-foreground">جميع الورديات مغلقة</p>
            </div>
          )}

          {activeShifts.map(shift => (
            <div key={shift.id} className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
              <div className="p-6">

                {/* Shift Header */}
                <div className="flex items-start justify-between mb-6">
                  {/* Left: Close Button */}
                  <button
                    onClick={() => closeShift(shift.id)}
                    className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white text-xs font-black rounded-xl transition-all shadow-md shadow-primary/20"
                  >
                    <Lock size={14} />
                    إغلاق الوردية
                  </button>

                  {/* Right: Shift Info */}
                  <div className="text-right flex items-center gap-4">
                    <div>
                      <div className="flex items-center gap-3 justify-end mb-1">
                        <div className="text-right">
                          <p className="text-base font-black text-foreground">{shift.cashier}</p>
                          <p className="text-xs text-muted-foreground font-semibold">{shift.branch}</p>
                        </div>
                        <span className="text-xs font-black text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
                          {shift.status}
                        </span>
                        <span className="text-sm font-black text-muted-foreground">وردية #{shift.id}</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                      <Unlock size={22} />
                    </div>
                  </div>
                </div>

                {/* Stats Grid - matches screenshot layout */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  {/* Opening Balance */}
                  <div className="bg-bg3/50 rounded-xl p-4 border border-border text-right">
                    <p className="text-[11px] font-bold text-muted-foreground mb-1">عهدة الافتتاح</p>
                    <p className="text-lg font-black text-foreground">{shift.openingBalance.toFixed(2)}</p>
                    <p className="text-[10px] text-muted-foreground">ج.م</p>
                  </div>

                  {/* Sales To Date */}
                  <div className="bg-primary/5 rounded-xl p-4 border border-primary/20 text-right">
                    <p className="text-[11px] font-bold text-primary mb-1">المبيعات كلي</p>
                    <p className="text-lg font-black text-primary">+{shift.salesToDate.toFixed(2)}</p>
                    <p className="text-[10px] text-primary/70">ج.م</p>
                  </div>

                  {/* Expenses */}
                  <div className="bg-bg3/50 rounded-xl p-4 border border-border text-right">
                    <p className="text-[11px] font-bold text-muted-foreground mb-1">المصروفات كلي</p>
                    <p className="text-lg font-black text-foreground">{shift.expenses.toFixed(2)}</p>
                    <p className="text-[10px] text-muted-foreground">ج.م</p>
                  </div>

                  {/* Net Expected */}
                  <div className="bg-bg3/50 rounded-xl p-4 border border-border text-right">
                    <p className="text-[11px] font-bold text-muted-foreground mb-1">المبلغ المتوقع بالدرج</p>
                    <p className="text-lg font-black text-foreground">{shift.netExpected.toFixed(2)}</p>
                    <p className="text-[10px] text-muted-foreground">ج.م</p>
                  </div>
                </div>

                {/* Footer: date + close shift button */}
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground font-semibold">
                    <span className="text-primary font-black">إغلاق الوردية ✖</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground font-semibold">
                    <span dir="ltr">{shift.openedAt}</span>
                    <Clock size={13} />
                    <span>تاريخ البدء:</span>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── CLOSED SHIFTS TABLE ──────────────────────────────────────── */}
      {activeTab === "closed" && (
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right">
              <thead className="bg-bg3/50 border-b border-border">
                <tr>
                  <th className="px-5 py-4 text-[11px] font-black text-muted-foreground uppercase tracking-wider">#</th>
                  <th className="px-5 py-4 text-[11px] font-black text-muted-foreground uppercase tracking-wider">الفرع / المستودع</th>
                  <th className="px-5 py-4 text-[11px] font-black text-muted-foreground uppercase tracking-wider">الكاشير</th>
                  <th className="px-5 py-4 text-[11px] font-black text-muted-foreground uppercase tracking-wider">رصيد الافتتاح</th>
                  <th className="px-5 py-4 text-[11px] font-black text-muted-foreground uppercase tracking-wider">إجمالي المبيعات</th>
                  <th className="px-5 py-4 text-[11px] font-black text-muted-foreground uppercase tracking-wider">المصروفات</th>
                  <th className="px-5 py-4 text-[11px] font-black text-muted-foreground uppercase tracking-wider">صافي الإغلاق</th>
                  <th className="px-5 py-4 text-[11px] font-black text-muted-foreground uppercase tracking-wider">وقت الفتح</th>
                  <th className="px-5 py-4 text-[11px] font-black text-muted-foreground uppercase tracking-wider">وقت الإغلاق</th>
                  <th className="px-5 py-4 text-[11px] font-black text-muted-foreground uppercase tracking-wider">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {CLOSED_SHIFTS.map(shift => (
                  <tr key={shift.id} className="hover:bg-bg3/30 transition-colors group">
                    <td className="px-5 py-4 font-black text-muted-foreground">#{shift.id}</td>
                    <td className="px-5 py-4 font-bold text-foreground">{shift.branch}</td>
                    <td className="px-5 py-4 font-bold text-foreground">{shift.cashier}</td>
                    <td className="px-5 py-4 font-bold text-foreground">{shift.openingBalance.toFixed(2)} ج.م</td>
                    <td className="px-5 py-4 font-black text-primary">{shift.totalSales.toLocaleString('ar-EG', { minimumFractionDigits: 2 })} ج.م</td>
                    <td className="px-5 py-4 font-bold text-red">{shift.expenses.toFixed(2)} ج.م</td>
                    <td className="px-5 py-4 font-black text-foreground">{shift.closingBalance.toLocaleString('ar-EG', { minimumFractionDigits: 2 })} ج.م</td>
                    <td className="px-5 py-4 font-semibold text-muted-foreground text-xs" dir="ltr">{shift.openedAt}</td>
                    <td className="px-5 py-4 font-semibold text-muted-foreground text-xs" dir="ltr">{shift.closedAt}</td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-black text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-white/10 px-3 py-1 rounded-full">
                        <Lock size={11} />
                        مغلقة
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── FOOTER ───────────────────────────────────────────────────── */}
      <div className="text-center text-[11px] text-muted-foreground font-medium pb-2">
        © 2026 نظام Axon ERP - جميع الحقوق محفوظة.
      </div>

    </div>
  );
}
