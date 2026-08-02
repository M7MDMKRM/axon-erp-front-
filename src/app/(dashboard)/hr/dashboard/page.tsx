"use client";

import {
  Users, Clock, CalendarX, Wallet,
  ChevronDown, ArrowLeftRight, Building2, CheckCircle, XCircle
} from "lucide-react";

// ── Mock Data ──────────────────────────────────────────────────────────────────
const DEPARTMENTS = [
  { name: "إدارة تكنولوجيا المعلومات والأنظمة", count: 0 },
  { name: "إدارة الموارد البشرية", count: 0 },
  { name: "قسم التطوير والبرمجة", count: 1 },
  { name: "الإدارة العامة", count: 0 },
  { name: "إدارة المبيعات", count: 0 },
  { name: "إدارة المشتريات والمخازن", count: 0 },
  { name: "الإدارة المالية", count: 0 },
  { name: "مكتب التحول الرقمي والتطوير", count: 0 },
];

const PENDING_LEAVES: any[] = []; // empty as in screenshot

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function HRDashboardPage() {
  return (
    <div className="space-y-6 max-w-[1500px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500" dir="rtl">

      {/* ── Top Nav Bar ── */}
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex items-center gap-3 bg-card border border-border p-1.5 rounded-lg shadow-sm text-sm">
          <div className="flex items-center gap-2 px-3 border-l border-border text-muted-foreground cursor-pointer hover:text-foreground">
            <span className="font-semibold text-primary">الفترة:</span> تصفية سريعة <ChevronDown size={14} />
          </div>
          <div className="flex items-center gap-2 px-3 text-muted-foreground opacity-40 pointer-events-none">
            من تاريخ <ArrowLeftRight size={12} className="mx-1" /> إلى تاريخ
          </div>
        </div>
        <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg text-sm font-bold shadow-md shadow-primary/20 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
          كافة الفروع والمستودعات
        </button>
      </div>

      {/* ── Header ── */}
      <div className="text-right">
        <h1 className="text-2xl font-black text-foreground">لوحة القيادة والمؤشرات التحليلية</h1>
        <p className="text-sm text-muted-foreground mt-1 font-medium max-w-3xl">
          مرحباً بك في نظام الفارس التجاري الشامل، نظرة عامة متكاملة على أداء النشاط، والتحركات المالية، والمخزون، والصيانة، والموارد البشرية.
        </p>
      </div>

      {/* ── Welcome Banner ── */}
      <div className="bg-gradient-to-r from-primary to-red-900 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none"></div>
        <div className="text-right z-10">
          <h2 className="text-xl md:text-2xl font-black text-white mb-2">
            أهلاً، سلوى حسن - موارد بشرية — موظف الموارد البشرية
          </h2>
          <p className="text-sm font-medium text-white/80">
            إدارة الموظفين - الحضور والانصراف - طلبات الإجازات - مسيرة الرواتب - التوظيف وإدارة PMO
          </p>
        </div>
        <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 text-white flex items-center justify-center shadow-lg shrink-0 z-10">
          <Users size={32} />
        </div>
      </div>

      {/* ── KPIs ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">

        {/* Card 1 — إجمالي الموظفين */}
        <div className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 h-full w-1 bg-blue-500 group-hover:w-2 transition-all duration-300"></div>
          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-500/10 text-blue-500 border border-blue-500/20 shrink-0">
            <Users size={22} />
          </div>
          <div className="text-right flex-1">
            <p className="text-xs font-bold text-muted-foreground">إجمالي الموظفين</p>
            <p className="text-3xl font-black text-foreground mt-0.5">2</p>
          </div>
        </div>

        {/* Card 2 — حضور اليوم */}
        <div className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 h-full w-1 bg-emerald-500 group-hover:w-2 transition-all duration-300"></div>
          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shrink-0">
            <Clock size={22} />
          </div>
          <div className="text-right flex-1">
            <p className="text-xs font-bold text-muted-foreground">حضور اليوم</p>
            <p className="text-3xl font-black text-foreground mt-0.5">0</p>
          </div>
        </div>

        {/* Card 3 — إجازات معلقة */}
        <div className="bg-card border border-amber-500/30 rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 h-full w-1 bg-amber-500 group-hover:w-2 transition-all duration-300"></div>
          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20 shrink-0">
            <CalendarX size={22} />
          </div>
          <div className="text-right flex-1">
            <p className="text-xs font-bold text-muted-foreground">إجازات معلقة</p>
            <p className="text-3xl font-black text-foreground mt-0.5">0</p>
          </div>
        </div>

        {/* Card 4 — رواتب الشهر */}
        <div className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 h-full w-1 bg-violet-500 group-hover:w-2 transition-all duration-300"></div>
          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-violet-500/10 text-violet-500 border border-violet-500/20 shrink-0">
            <Wallet size={22} />
          </div>
          <div className="text-right flex-1">
            <p className="text-xs font-bold text-muted-foreground">رواتب الشهر (ج.م)</p>
            <p className="text-3xl font-black text-foreground mt-0.5">0</p>
          </div>
        </div>

      </div>

      {/* ── Bottom Two Panels ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Right Panel — Departments */}
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border flex justify-end items-center">
            <h2 className="text-sm font-black text-foreground flex items-center gap-2">
              الأقسام <Building2 size={16} className="text-primary" />
            </h2>
          </div>
          <div className="divide-y divide-border/40">
            {DEPARTMENTS.map((dept, idx) => (
              <div key={idx} className="flex items-center justify-between px-5 py-3.5 hover:bg-bg3/40 transition-colors">
                {/* Count badge */}
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-black px-2.5 py-1 rounded-full ${
                    dept.count > 0
                      ? "bg-primary/10 text-primary"
                      : "bg-bg3 text-muted-foreground"
                  }`}>
                    {dept.count} موظف
                  </span>
                </div>
                {/* Department name */}
                <p className="text-sm font-bold text-foreground text-right">{dept.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Left Panel — Pending Leaves */}
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 border-b border-border flex justify-end items-center">
            <h2 className="text-sm font-black text-foreground flex items-center gap-2">
              طلبات الإجازات المعلقة <CalendarX size={16} className="text-amber-500" />
            </h2>
          </div>

          <div className="overflow-x-auto flex-1">
            <table className="w-full text-sm text-center">
              <thead className="text-muted-foreground font-bold border-b border-border/50 text-xs bg-bg2/30">
                <tr>
                  <th className="px-5 py-3">إجراء</th>
                  <th className="px-5 py-3">إلى</th>
                  <th className="px-5 py-3">من</th>
                  <th className="px-5 py-3">النوع</th>
                  <th className="px-5 py-3">الموظف</th>
                </tr>
              </thead>
              <tbody>
                {PENDING_LEAVES.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-16 text-center">
                      <div className="flex flex-col items-center gap-2 text-muted-foreground">
                        <CalendarX size={32} className="opacity-20" />
                        <p className="text-xs font-bold opacity-40">لا توجد طلبات إجازات معلقة</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  PENDING_LEAVES.map((leave: any, idx: number) => (
                    <tr key={idx} className="hover:bg-bg3/40 transition-colors divide-y divide-border/30">
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button className="w-7 h-7 flex items-center justify-center rounded-md bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 transition-colors">
                            <CheckCircle size={14} />
                          </button>
                          <button className="w-7 h-7 flex items-center justify-center rounded-md bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors">
                            <XCircle size={14} />
                          </button>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-muted-foreground text-xs">{leave.to}</td>
                      <td className="px-5 py-3 text-muted-foreground text-xs">{leave.from}</td>
                      <td className="px-5 py-3">
                        <span className="px-2 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold">{leave.type}</span>
                      </td>
                      <td className="px-5 py-3 font-bold text-foreground text-xs">{leave.employee}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
