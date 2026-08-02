"use client";

import { useState } from "react";
import {
  TrendingUp, Target, CheckCircle2, BarChart3, Calendar,
  ChevronDown, ChevronUp, Plus, Settings, AlertCircle,
  Clock, Users, Zap, ArrowRight, Award, Activity
} from "lucide-react";

// ── Types ────────────────────────────────────────────────────────────────────
interface KPI {
  id: number;
  title: string;
  description: string;
  target: number;
  current: number;
  unit: string;
  status: "on-track" | "at-risk" | "off-track";
  dueDate: string;
}

interface Initiative {
  id: number;
  title: string;
  description: string;
  owner: string;
  startDate: string;
  endDate: string;
  progress: number;
  status: "completed" | "in-progress" | "pending" | "delayed";
  priority: "high" | "medium" | "low";
  tasks: Task[];
}

interface Task {
  id: number;
  title: string;
  status: "done" | "in-progress" | "pending";
  assignee: string;
}

// ── Mock Data ────────────────────────────────────────────────────────────────
const KPIS: KPI[] = [
  {
    id: 1,
    title: "نسبة إعداد وتدريب الموظفين على شاشة المبيعات POS",
    description: "المدراء: تعلن العلاقة أفضل ERP بتاريخ 31 مارس 2027",
    target: 100,
    current: 66,
    unit: "%",
    status: "on-track",
    dueDate: "31 مارس 2027",
  },
  {
    id: 2,
    title: "متوسط سرعة إتمام المعاملة المبيعية عبر القائمة الذكية",
    description: "المدراء: تعلن العلاقة أفضل ERP بتاريخ 31 مارس 2027",
    target: 25,
    current: 15,
    unit: "ثانية",
    status: "at-risk",
    dueDate: "31 مارس 2027",
  },
  {
    id: 3,
    title: "نسبة محاذاة الجرد الفعلي للمستودعات مع بيانات النظام المكتشفة",
    description: "المدراء: تعلن العلاقة أفضل ERP بتاريخ 31 مارس 2027",
    target: 100,
    current: 95,
    unit: "%",
    status: "on-track",
    dueDate: "31 مارس 2027",
  },
];

const INITIATIVES: Initiative[] = [
  {
    id: 1,
    title: "إطلاق وتفعيل نظام إدارة الشركات والـ ERP الجديد",
    description: "المبادرة الرئيسية لاعتماد النظام والتحول الرقمي الشامل",
    owner: "محمد مكرم",
    startDate: "2026-06-01",
    endDate: "2026-12-31",
    progress: 38,
    status: "in-progress",
    priority: "high",
    tasks: [
      { id: 1, title: "إعداد البنية التحتية والخوادم", status: "done", assignee: "فريق تقنية المعلومات" },
      { id: 2, title: "تدريب المستخدمين على الواجهة الأساسية", status: "in-progress", assignee: "أحمد البنا" },
      { id: 3, title: "نقل البيانات التاريخية والمحفوظات", status: "pending", assignee: "خالد الفارس" },
      { id: 4, title: "تفعيل وحدة المبيعات والمشتريات", status: "pending", assignee: "محمد مكرم" },
    ],
  },
  {
    id: 2,
    title: "تطوير وتحسين منظومة الموارد البشرية الرقمية",
    description: "أتمتة إجراءات الموارد البشرية وربطها بالنظام المركزي",
    owner: "أحمد البنا",
    startDate: "2026-07-01",
    endDate: "2027-03-31",
    progress: 0,
    status: "pending",
    priority: "medium",
    tasks: [
      { id: 1, title: "تحليل متطلبات النظام الحالي", status: "pending", assignee: "أحمد البنا" },
      { id: 2, title: "تصميم هيكل الرواتب والدرجات", status: "pending", assignee: "فريق HR" },
    ],
  },
];

// ── Helper Components ─────────────────────────────────────────────────────────

function CircularProgress({ value, size = 80, stroke = 7, color = "#C2102A" }: {
  value: number; size?: number; stroke?: number; color?: string;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="var(--border)" strokeWidth={stroke}
        />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1s ease" }}
        />
      </svg>
      <span className="absolute text-sm font-black text-foreground">{value}%</span>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; cls: string }> = {
    "on-track":   { label: "على المسار",  cls: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" },
    "at-risk":    { label: "في خطر",      cls: "bg-amber-500/10 text-amber-500 border-amber-500/20" },
    "off-track":  { label: "متأخر",       cls: "bg-red/10 text-red border-red/20" },
    "completed":  { label: "مكتملة",      cls: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" },
    "in-progress":{ label: "جارية",       cls: "bg-red/10 text-red border-red/20" },
    "pending":    { label: "معلقة",       cls: "bg-gray-500/10 text-gray-400 border-gray-500/20" },
    "delayed":    { label: "متأخرة",      cls: "bg-amber-500/10 text-amber-500 border-amber-500/20" },
    "done":       { label: "منجزة",       cls: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" },
  };
  const s = map[status] ?? { label: status, cls: "bg-gray-500/10 text-gray-400 border-gray-500/20" };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${s.cls}`}>
      {s.label}
    </span>
  );
}

function KPIProgressBar({ kpi }: { kpi: KPI }) {
  const pct = Math.min(Math.round((kpi.current / kpi.target) * 100), 100);
  const barColor =
    kpi.status === "on-track" ? "#10B981" :
    kpi.status === "at-risk"  ? "#F59E0B" : "#C2102A";

  return (
    <div className="p-5 rounded-2xl border border-border bg-card hover:border-red/30 hover:shadow-lg hover:shadow-red/5 transition-all duration-300 space-y-3">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-foreground leading-snug line-clamp-2">{kpi.title}</p>
          <p className="text-xs text-muted-foreground mt-1 leading-relaxed line-clamp-1">{kpi.description}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-black text-muted-foreground bg-bg3 px-2 py-1 rounded-lg">{kpi.target} {kpi.unit === "ثانية" ? "ثا" : "هدف"}</span>
          <StatusBadge status={kpi.status} />
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex justify-between items-center text-xs font-bold">
          <span className="text-muted-foreground">التقدم الحالي</span>
          <span style={{ color: barColor }}>{kpi.current} {kpi.unit === "ثانية" ? "ثانية" : "%"}</span>
        </div>
        <div className="h-2.5 bg-bg3 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000"
            style={{ width: `${pct}%`, backgroundColor: barColor, boxShadow: `0 0 8px ${barColor}50` }}
          />
        </div>
        <div className="flex justify-between items-center text-[11px] text-muted-foreground font-medium">
          <span>0</span>
          <span>الهدف: {kpi.target} {kpi.unit}</span>
        </div>
      </div>
    </div>
  );
}

function GanttBar({ initiative }: { initiative: Initiative }) {
  const [expanded, setExpanded] = useState(false);

  const start = new Date(initiative.startDate);
  const end   = new Date(initiative.endDate);
  const totalDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24));
  const elapsed   = Math.ceil((Date.now() - start.getTime()) / (1000 * 3600 * 24));
  const pct = Math.min(Math.max(Math.round((elapsed / totalDays) * 100), 0), 100);

  const priorityColor =
    initiative.priority === "high"   ? "#C2102A" :
    initiative.priority === "medium" ? "#F59E0B" : "#10B981";

  return (
    <div className="rounded-2xl border border-border bg-card hover:border-red/30 transition-all duration-300 overflow-hidden">
      {/* Header */}
      <div className="p-5 flex items-start gap-4">
        <div
          className="w-1.5 rounded-full shrink-0 mt-1"
          style={{ height: "40px", backgroundColor: priorityColor }}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <p className="text-sm font-bold text-foreground leading-snug">{initiative.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{initiative.description}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <StatusBadge status={initiative.status} />
              <button
                onClick={() => setExpanded(!expanded)}
                className="p-1.5 rounded-lg hover:bg-bg3 text-muted-foreground hover:text-foreground transition-colors"
              >
                {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            </div>
          </div>

          {/* Gantt Timeline */}
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-[11px] text-muted-foreground font-medium">
              <span>{initiative.startDate}</span>
              <span className="text-red font-bold">{initiative.progress}% مكتمل</span>
              <span>{initiative.endDate}</span>
            </div>
            {/* Track */}
            <div className="relative h-3 bg-bg3 rounded-full overflow-hidden">
              {/* Progress */}
              <div
                className="absolute h-full rounded-full transition-all duration-1000"
                style={{
                  width: `${initiative.progress}%`,
                  backgroundColor: "#C2102A",
                  boxShadow: "0 0 10px rgba(194,16,42,0.4)",
                }}
              />
              {/* Time elapsed marker */}
              <div
                className="absolute top-0 h-full w-0.5 bg-amber-400 z-10"
                style={{ left: `${pct}%` }}
              />
            </div>
            <div className="flex items-center gap-4 text-[11px] font-medium">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Users size={11} /> {initiative.owner}
              </span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Clock size={11} /> {totalDays} يوم إجمالاً
              </span>
              <span className="flex items-center gap-1.5 text-amber-500">
                <Activity size={11} /> اليوم عند {pct}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tasks Expanded */}
      {expanded && (
        <div className="border-t border-border bg-bg3/50 px-5 py-4 space-y-2">
          <p className="text-xs font-black text-muted-foreground mb-3 flex items-center gap-2">
            <CheckCircle2 size={13} /> المهام المرتبطة بالمبادرة
          </p>
          {initiative.tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between bg-card rounded-xl border border-border px-4 py-2.5 hover:border-red/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${
                  task.status === "done"        ? "bg-emerald-500" :
                  task.status === "in-progress" ? "bg-red animate-pulse" : "bg-gray-500"
                }`} />
                <span className="text-xs font-semibold text-foreground">{task.title}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] text-muted-foreground">{task.assignee}</span>
                <StatusBadge status={task.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function InitiativesPage() {
  const totalInitiatives    = INITIATIVES.length;
  const completedInitiatives = INITIATIVES.filter(i => i.status === "completed").length;
  const inProgressInitiatives = INITIATIVES.filter(i => i.status === "in-progress").length;
  const avgProgress = Math.round(
    INITIATIVES.reduce((sum, i) => sum + i.progress, 0) / INITIATIVES.length
  );
  const digitalCompletionRate = 86.5;

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* ── Page Header ─────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-foreground flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-red/10 border border-red/20 flex items-center justify-center">
                <TrendingUp size={20} className="text-red" />
              </span>
              لوحة قيادة التحول الرقمي (PMO)
            </h1>
            <p className="text-sm text-muted-foreground mt-2 font-medium leading-relaxed max-w-2xl">
              متابعة وقيادة مبادرات التحول الرقمي ضمن إطار منهجي، وقياس مؤشرات الأداء الرئيسية{" "}
              <span className="text-red font-bold">(KPIs)</span>، ومتابعة الجدول الزمني للمبادرات والمهام الرقمية.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="flex items-center gap-2 bg-bg3 border border-border text-muted-foreground px-4 py-2.5 rounded-xl text-sm font-bold hover:border-red/30 hover:text-foreground transition-all">
              <Calendar size={16} />
              تصفية بالفترة
            </button>
            <button className="flex items-center gap-2 bg-red text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-red/20 hover:bg-red-hot hover:-translate-y-0.5 transition-all">
              <Plus size={16} />
              إضافة مبادرة جديدة
            </button>
          </div>
        </div>
      </div>

      {/* ── Top KPI Cards ────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

        {/* Card 1: Total Initiatives */}
        <div className="bg-card border border-border rounded-2xl p-5 hover:-translate-y-1 hover:shadow-xl hover:shadow-red/5 transition-all duration-300 group">
          <div className="flex justify-between items-start">
            <div className="p-3 rounded-xl bg-red/10 group-hover:scale-110 transition-transform duration-300">
              <Target size={22} className="text-red" />
            </div>
            <div className="text-left rtl:text-right">
              <p className="text-xs font-bold text-muted-foreground">إجمالي المبادرات الرقمية</p>
              <p className="text-3xl font-black text-foreground mt-1">{totalInitiatives}</p>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-border">
            <span className="text-xs font-bold text-muted-foreground">مبادرة التحول الكاملة</span>
          </div>
        </div>

        {/* Card 2: Completed */}
        <div className="bg-card border border-border rounded-2xl p-5 hover:-translate-y-1 hover:shadow-xl hover:shadow-red/5 transition-all duration-300 group">
          <div className="flex justify-between items-start">
            <div className="p-3 rounded-xl bg-emerald-500/10 group-hover:scale-110 transition-transform duration-300">
              <CheckCircle2 size={22} className="text-emerald-500" />
            </div>
            <div className="text-left rtl:text-right">
              <p className="text-xs font-bold text-muted-foreground">المبادرات المنجزة</p>
              <p className="text-3xl font-black text-foreground mt-1">
                {completedInitiatives}
                <span className="text-lg text-muted-foreground font-semibold"> من {totalInitiatives}</span>
              </p>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-border flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-bg3 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full"
                style={{ width: `${(completedInitiatives / totalInitiatives) * 100}%` }}
              />
            </div>
            <span className="text-xs font-bold text-emerald-500">
              {Math.round((completedInitiatives / totalInitiatives) * 100)}%
            </span>
          </div>
        </div>

        {/* Card 3: Avg Progress - Circular */}
        <div className="bg-card border border-border rounded-2xl p-5 hover:-translate-y-1 hover:shadow-xl hover:shadow-red/5 transition-all duration-300 group flex flex-col">
          <div className="flex justify-between items-start">
            <div className="p-3 rounded-xl bg-amber-500/10 group-hover:scale-110 transition-transform duration-300">
              <BarChart3 size={22} className="text-amber-500" />
            </div>
            <div className="text-left rtl:text-right">
              <p className="text-xs font-bold text-muted-foreground">نسبة المبادرات</p>
              <p className="text-3xl font-black text-foreground mt-1">{avgProgress}%</p>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
            <span className="text-xs font-bold text-muted-foreground">متوسط الإنجاز الفعلي</span>
            <CircularProgress value={avgProgress} size={44} stroke={5} color="#F59E0B" />
          </div>
        </div>

        {/* Card 4: Digital Rate - Circular */}
        <div className="bg-card border border-border rounded-2xl p-5 hover:-translate-y-1 hover:shadow-xl hover:shadow-red/5 transition-all duration-300 group flex flex-col">
          <div className="flex justify-between items-start">
            <div className="p-3 rounded-xl bg-red/10 group-hover:scale-110 transition-transform duration-300">
              <Award size={22} className="text-red" />
            </div>
            <div className="text-left rtl:text-right">
              <p className="text-xs font-bold text-muted-foreground">معدل إنجاز رقمي</p>
              <p className="text-3xl font-black text-foreground mt-1">{digitalCompletionRate}%</p>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
            <span className="text-xs font-bold text-muted-foreground">نظام الشركات والمؤشرات</span>
            <CircularProgress value={digitalCompletionRate} size={44} stroke={5} color="#C2102A" />
          </div>
        </div>
      </div>

      {/* ── Main Content: 2-column layout ───────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

        {/* LEFT: Timeline / Gantt ────────────────────────── */}
        <div className="lg:col-span-3 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black text-foreground flex items-center gap-2">
              <span className="w-2 h-5 bg-red rounded-full" />
              المخطط الزمني والمهام الجارية
            </h2>
            <button className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors">
              <Settings size={14} /> إدارة المبادرات
            </button>
          </div>

          <div className="space-y-4">
            {INITIATIVES.map((initiative) => (
              <GanttBar key={initiative.id} initiative={initiative} />
            ))}
          </div>

          {/* Legend */}
          <div className="bg-card border border-border rounded-2xl p-4 flex flex-wrap items-center gap-5">
            <p className="text-xs font-black text-muted-foreground">مفتاح المخطط الزمني:</p>
            <div className="flex flex-wrap gap-4">
              {[
                { color: "#C2102A", label: "نسبة الإنجاز" },
                { color: "#F59E0B", label: "موضع اليوم الحالي" },
                { color: "#1a1a1a", label: "المسار الزمني الكلي" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className="w-5 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs font-semibold text-muted-foreground">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: KPIs ───────────────────────────────────── */}
        <div className="lg:col-span-2 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black text-foreground flex items-center gap-2">
              <span className="w-2 h-5 bg-emerald-500 rounded-full" />
              مؤشرات قياس الأداء للتحول الرقمي (KPIs)
            </h2>
            <button className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors">
              <Plus size={14} /> إضافة مؤشر
            </button>
          </div>

          <div className="space-y-4">
            {KPIS.map((kpi) => (
              <KPIProgressBar key={kpi.id} kpi={kpi} />
            ))}
          </div>

          {/* Summary Card */}
          <div className="bg-gradient-to-br from-red/5 via-card to-card border border-red/20 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-red/15 flex items-center justify-center">
                <Zap size={18} className="text-red" />
              </div>
              <div>
                <p className="text-sm font-black text-foreground">ملخص أداء التحول</p>
                <p className="text-xs text-muted-foreground">حتى {new Date().toLocaleDateString("ar-SA")}</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { label: "مؤشرات على المسار الصحيح", count: KPIS.filter(k => k.status === "on-track").length, color: "text-emerald-500", bg: "bg-emerald-500/10" },
                { label: "مؤشرات في منطقة الخطر", count: KPIS.filter(k => k.status === "at-risk").length, color: "text-amber-500", bg: "bg-amber-500/10" },
                { label: "مؤشرات خارج المسار", count: KPIS.filter(k => k.status === "off-track").length, color: "text-red", bg: "bg-red/10" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-muted-foreground">{row.label}</span>
                  <span className={`text-xs font-black px-2.5 py-1 rounded-lg ${row.bg} ${row.color}`}>
                    {row.count} مؤشر
                  </span>
                </div>
              ))}
            </div>
            <button className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-red/30 text-red text-xs font-bold hover:bg-red/10 transition-colors">
              عرض تقرير التحول الكامل <ArrowRight size={14} />
            </button>
          </div>

          {/* Alert */}
          <div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-4 flex items-start gap-3">
            <AlertCircle size={18} className="text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-black text-amber-500">تنبيه: مؤشر في منطقة الخطر</p>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                متوسط سرعة المعاملة المبيعية (15 ثانية حالياً) يحتاج مراجعة لتحسين الأداء وتحقيق الهدف المطلوب.
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
