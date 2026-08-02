"use client";

import { useState } from "react";
import {
  Wallet, Receipt, Package, PieChart, Network, HandCoins,
  BookMarked, Scale, Target, FileText, Users, Filter,
  CalendarDays, Settings2, ShieldCheck, ArrowUp, ArrowDown,
  ArrowLeftRight, ArrowRightLeft, ChevronDown, AlignJustify, TrendingUp,
  Truck, Coins, AlertTriangle, MonitorSmartphone, ShoppingCart, Briefcase, Activity, CheckCircle, Copy, Box, Download, Printer,
  RefreshCw, CheckSquare, XCircle, CreditCard, Clock, ReceiptText, Map, CircleDollarSign
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell, LineChart, Line } from "recharts";

// ─── Data ──────────────────────────────────────────────────────────────────────
const TABS = [
  { label: "المالية والحسابات والشركاء", icon: ShieldCheck },
  { label: "التحليلات العامة", icon: Activity },
  { label: "المبيعات والعمليات التجارية", icon: Receipt },
  { label: "مؤشرات وتشغيل المناديب", icon: Users }
];

// ── Financial Data
const FIN_KPIS = [
  { label: "إجمالي السيولة المتاحة", value: "11,872.00", sub: "أرصدة الصناديق والبنوك الحالية", icon: Wallet, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
  { label: "إجمالي المصروفات العامة", value: "0.00", sub: "خلال الفترة المحددة", icon: Receipt, color: "text-pink-500", bg: "bg-pink-500/10", border: "border-pink-500/20" },
  { label: "تقييم المخزون بالتكلفة", value: "19,000.00", sub: "إجمالي تكلفة المنتجات الحالية", icon: Package, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" },
  { label: "صافي هامش الربح للفترة", value: "11,536.00", sub: "بعد استقطاع الشراء والمصاريف", icon: PieChart, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" }
];

const FIN_QUICK_ACTIONS = [
  { label: "شجرة الحسابات", icon: Network },
  { label: "المصروفات", icon: Receipt },
  { label: "سند قبض/ دفع", icon: HandCoins },
  { label: "دفتر اليومية", icon: BookMarked },
  { label: "ميزان المراجعة", icon: Scale },
  { label: "الأرباح والخسائر", icon: Target },
  { label: "التقارير المالية", icon: FileText },
  { label: "نظام الشركاء", icon: Users },
];

const FIN_SALES_DATA = [
  { name: "2026-02", sales: 2000, purchases: 1000 },
  { name: "2026-03", sales: 4000, purchases: 2000 },
  { name: "2026-04", sales: 3500, purchases: 1500 },
  { name: "2026-05", sales: 7000, purchases: 3000 },
  { name: "2026-06", sales: 6000, purchases: 2500 },
  { name: "2026-07", sales: 9000, purchases: 4000 },
];

const FIN_CAPITAL_DATA = [
  { name: "Abdo Elbanaa", value: 560000, color: "#0ea5e9" }
];

const FIN_BALANCES = [
  { label: "النقدية", balance: 5404.00, type: "up" },
  { label: "البنك", balance: 2500.00, type: "up" },
  { label: "المخزون", balance: 5000.00, type: "up" },
  { label: "ضريبة الشراء ورسم المدخلات", balance: 0.00, type: "neutral" },
  { label: "العملاء (حسابات المدينين)", balance: 3534.00, type: "up" },
  { label: "صندوق المعرض الرئيسي", balance: 6428.00, type: "up" },
  { label: "صندوق مبيعات نقاط البيع", balance: 834.00, type: "down" },
  { label: "البنك الأهلي المصري", balance: 2500.00, type: "down" },
];

// ── General Analytics Data
const GEN_KPIS = [
  { label: "صافي المبيعات", value: "11,536.00", sub: "الفواتير المؤكدة للفترة", icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { label: "توريدات المشتريات", value: "0.00", sub: "المستلمة من الموردين", icon: Truck, color: "text-blue-500", bg: "bg-blue-500/10" },
  { label: "الأرباح التشغيلية المقدرة", value: "11,536.00", sub: "# ربح تشغيلي موجب", icon: Coins, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { label: "أصناف ناقصة بالمستودع", value: "3 أصناف", sub: "تحتاج إلى إعادة طلب", icon: AlertTriangle, color: "text-red-500", bg: "bg-red-500/10", isAlert: true }
];

const GEN_AREA_DATA = [
  { name: "2026-03", sales: 25000, purchases: 15000 },
  { name: "2026-04", sales: 140000, purchases: 120000 },
  { name: "2026-05", sales: 135000, purchases: 130000 },
  { name: "2026-06", sales: 132000, purchases: 130000 },
  { name: "2026-07", sales: 145000, purchases: 135000 },
];

const GEN_PIE_DATA = [
  { name: "Abdo Elbanaa", value: 560000, color: "#0ea5e9" }
];

const GEN_INVENTORY_LOGS = [
  { id: 1, date: "2026-07-08 18:28", wh: "سيارة: أحمد المدير - 123", name: "Home 2", ref: "GEN-0004", qty: "+41.0", balance: "41.0", reason: "شحن بضائع لسيارة رحلة TRIP-20260706-0002" },
  { id: 2, date: "2026-07-06 16:28", wh: "المستودع المركزي", name: "Home 2", ref: "GEN-0004", qty: "-41.0", balance: "359.0", reason: "شحن بضائع لسيارة رحلة TRIP-20260706-0002" },
  { id: 3, date: "2026-07-05 18:27", wh: "المستودع المركزي", name: "Home 2", ref: "GEN-0004", qty: "+400.0", balance: "400.0", reason: "مخزون افتتاحي عند إضافة المنتج" },
  { id: 4, date: "2026-07-04 20:43", wh: "المستودع المركزي", name: "ببسي", ref: "MEAL-0003", qty: "-1.0", balance: "4.0", reason: "خصم وجبة جاهزة للمطبخ" },
  { id: 5, date: "2026-07-04 20:39", wh: "المستودع المركزي", name: "ببسي", ref: "MEAL-0003", qty: "-1.0", balance: "3.0", reason: "خصم وجبة جاهزة للمطبخ" },
];

// ── Sales Data
const SALES_KPIS = [
  { label: "إجمالي عروض الأسعار", value: "0", sub: "عروض معتمدة مبدئياً", icon: FileText, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500" },
  { label: "عروض أسعار تحولت لفواتير", value: "0", sub: "عروض معتمدة مصادقة", icon: CheckCircle, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500" },
  { label: "إجمالي مرتجع المبيعات", value: "0.00", sub: "المبالغ المستردة من العملاء", icon: ArrowLeftRight, color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500" },
  { label: "خسائر التوالف والأضرار", value: "0.00", sub: "البضاعة التالفة بعد الشراء", icon: AlertTriangle, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500", isAlert: true }
];

const SALES_INVOICES = [
  { id: 1, ref: "INV-20260704-0005", customer: "مؤسسة الفارس للتوريدات", date: "2026-07-04", status: "مسددة", total: "534.00 ج.م" },
  { id: 2, ref: "INV-20260704-0004", customer: "مؤسسة الفارس للتوريدات", date: "2026-07-04", status: "مسددة", total: "400.00 ج.م" },
  { id: 3, ref: "INV-20260704-0003", customer: "مجموعة الأفق التجارية", date: "2026-07-04", status: "أجل", total: "3,534.00 ج.م" },
  { id: 4, ref: "INV-20260704-0002", customer: "مجموعة الأفق التجارية", date: "2026-07-04", status: "مسددة", total: "4,500.00 ج.م" },
  { id: 5, ref: "INV-20260704-0001", customer: "مجموعة الأفق التجارية", date: "2026-07-04", status: "مسددة", total: "2,508.00 ج.م" },
];

// ── Delegates Data
const DEL_KPIS = [
  { label: "خطوط السير النشطة", value: "0", icon: Map, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500" },
  { label: "الرحلات الجارية", value: "1", icon: Truck, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500" },
  { label: "مناديب المبيعات", value: "1", icon: Users, color: "text-indigo-500", bg: "bg-indigo-500/10", border: "border-indigo-500" },
  { label: "تحصيلات الفترة الحالية", value: "0.00 ج.م", icon: CircleDollarSign, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500" }
];

const DEL_TRIPS = [
  { id: 1, ref: "TRIP-20260706-0002", subRef: "123", delegate: "", type: "vansales", custody: "0.00 ج.م", status: "out_for_delivery" },
  { id: 2, ref: "TRIP-20260706-0001", subRef: "123", delegate: "", type: "presales", custody: "0.00 ج.م", status: "draft" },
];


// ─── Helpers ───────────────────────────────────────────────────────────────────
const fmt = (n: number) => n.toLocaleString("ar-EG", { minimumFractionDigits: 2 });

// ─── Sub Components ────────────────────────────────────────────────────────────

function FinancialTabContent() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {FIN_KPIS.map((kpi, idx) => (
          <div key={idx} className="bg-card border border-border rounded-2xl p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className={`absolute top-0 right-0 h-full w-1 ${kpi.bg} transition-all duration-300 group-hover:w-2`}></div>
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 flex items-center justify-center rounded-lg ${kpi.bg} ${kpi.color}`}>
                <kpi.icon size={20} />
              </div>
            </div>
            <div className="text-right mt-2">
              <p className="text-xs font-bold text-muted-foreground">{kpi.label}</p>
              <div className="flex items-end justify-start gap-1 mt-1">
                <p className="text-2xl font-black text-foreground" dir="ltr">{kpi.value}</p>
              </div>
              <p className="text-[10px] font-semibold text-muted-foreground mt-2">{kpi.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <h2 className="text-sm font-black text-foreground flex items-center gap-2 mb-4">
          <Settings2 size={16} className="text-primary" /> الاختصارات والعمليات المحاسبية
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
          {FIN_QUICK_ACTIONS.map((action, idx) => (
            <button key={idx} className="flex flex-col items-center justify-center gap-3 py-4 px-2 bg-card hover:bg-bg3 border border-border rounded-2xl transition-colors group shadow-sm">
              <div className="text-muted-foreground group-hover:text-primary transition-colors">
                <action.icon size={22} className={
                  idx === 0 ? "text-emerald-500" :
                  idx === 1 ? "text-pink-500" :
                  idx === 2 ? "text-indigo-500" :
                  idx === 3 ? "text-blue-500" :
                  idx === 4 ? "text-blue-400" :
                  idx === 5 ? "text-emerald-500" :
                  idx === 6 ? "text-amber-500" :
                  "text-purple-500"
                } />
              </div>
              <span className="text-xs font-bold text-foreground text-center">{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-5 shadow-sm relative">
          <h2 className="text-sm font-black text-foreground flex items-center gap-2 mb-6">
            <TrendingUp size={16} className="text-primary" />
            مبيعات ومشتريات المؤسسة
          </h2>
          <div className="h-[280px] w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={FIN_SALES_DATA} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} dx={-10} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333', borderRadius: '8px' }} itemStyle={{ color: '#fff' }} />
                <Line type="monotone" dataKey="sales" name="المبيعات" stroke="#0ea5e9" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
                <Line type="monotone" dataKey="purchases" name="المشتريات" stroke="#f43f5e" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#f43f5e]"></span>
              <span className="text-xs font-bold text-muted-foreground">المشتريات</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#0ea5e9]"></span>
              <span className="text-xs font-bold text-muted-foreground">المبيعات</span>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex flex-col">
          <h2 className="text-sm font-black text-foreground flex items-center gap-2 mb-2">
            <PieChart size={16} className="text-primary" />
            توزيع رأس المال
          </h2>
          <div className="flex-1 flex flex-col items-center justify-center relative min-h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie data={FIN_CAPITAL_DATA} cx="50%" cy="50%" innerRadius={80} outerRadius={110} paddingAngle={0} dataKey="value" stroke="none">
                  {FIN_CAPITAL_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </RechartsPieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[10px] font-bold text-muted-foreground mb-1">رأس المال الإجمالي</span>
              <span className="text-2xl font-black text-foreground flex items-baseline gap-1">
                560,000 <span className="text-sm">ج.م</span>
              </span>
              <span className="text-xs font-black text-primary mt-1 bg-primary/10 px-2 py-0.5 rounded-full">100.0%</span>
            </div>
          </div>
          <div className="flex justify-center mt-2">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#0ea5e9]"></span>
              <span className="text-xs font-bold text-muted-foreground">Abdo Elbanaa</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 flex items-center gap-2 mb-2">
            <Wallet size={15} className="text-primary" />
            <h2 className="font-black text-foreground text-sm">تفاصيل أرصدة الخزائن والبنوك</h2>
          </div>
          <div className="px-4 pb-4 space-y-3 h-[220px] overflow-y-auto custom-scrollbar">
            {FIN_BALANCES.map((bal, idx) => (
              <div key={idx} className="flex items-center justify-between py-1.5 border-b border-border/50 last:border-0 border-dashed">
                <div className="flex items-center gap-2">
                  {bal.type === "up" ? <ArrowUp size={12} className="text-muted-foreground" /> : bal.type === "down" ? <ArrowDown size={12} className="text-muted-foreground" /> : <span className="w-3" />}
                  <span className="text-xs font-bold text-foreground text-right" dir="rtl">
                    {bal.balance > 0 ? <span className="font-black" dir="ltr">{fmt(bal.balance)} ج.م</span> : <span className="font-black" dir="ltr">0.00 ج.م</span>}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-muted-foreground">{bal.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex flex-col">
          <h2 className="text-sm font-black text-foreground flex items-center gap-2 mb-4">
            <PieChart size={16} className="text-pink-500" /> توزيع المصروفات التشغيلية
          </h2>
          <div className="flex-1 flex items-center justify-center">
            <p className="text-xs font-bold text-muted-foreground opacity-60">لا يوجد مصروفات للفترة.</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex flex-col">
          <h2 className="text-sm font-black text-foreground flex items-center gap-2 mb-6">
            <Users size={16} className="text-emerald-500" /> حقوق الملكية والشركاء
          </h2>
          <div className="flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-black text-emerald-500" dir="ltr">560,000.00 ج.م</span>
              <span className="text-xs font-bold text-foreground">Abdo Elbanaa</span>
            </div>
            <div className="mt-auto pt-6 text-right cursor-pointer hover:opacity-80 transition-opacity">
              <p className="text-xs font-bold text-foreground flex items-center justify-end gap-1">
                سجل توزيع الأرباح والمسحوبات <ArrowLeftRight size={12} className="rotate-180" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GeneralAnalyticsTabContent() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {GEN_KPIS.map((kpi, idx) => (
          <div key={idx} className="bg-card border border-border rounded-2xl p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className={`absolute top-0 right-0 h-full w-1 ${kpi.isAlert ? 'bg-red-500' : 'bg-transparent group-hover:bg-primary'} transition-colors`}></div>
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 flex items-center justify-center rounded-lg ${kpi.bg} ${kpi.color}`}>
                <kpi.icon size={20} />
              </div>
            </div>
            <div className="text-right mt-2">
              <p className="text-xs font-bold text-muted-foreground">{kpi.label}</p>
              <div className="flex items-end justify-start gap-1 mt-1">
                <p className={`text-2xl font-black ${kpi.isAlert ? 'text-red-500' : 'text-foreground'}`} dir="ltr">{kpi.value}</p>
              </div>
              <p className={`text-[10px] font-semibold mt-2 ${kpi.isAlert ? 'text-red-500' : 'text-muted-foreground'}`}>{kpi.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-start">
        <div className="flex flex-col items-start">
          <h2 className="text-sm font-black text-foreground flex items-center gap-2 mb-4">
            <Activity size={16} className="text-primary" /> لوحة الإجراءات السريعة والاختصارات
          </h2>
          <div className="flex gap-4">
             <button className="flex flex-col items-center justify-center gap-3 py-4 px-8 w-32 bg-card hover:bg-bg3 border border-border rounded-2xl transition-colors shadow-sm">
                <Scale size={24} className="text-red-500" />
                <span className="text-xs font-bold text-foreground">الميزان</span>
             </button>
             <button className="flex flex-col items-center justify-center gap-3 py-4 px-8 w-32 bg-card hover:bg-bg3 border border-border rounded-2xl transition-colors shadow-sm">
                <FileText size={24} className="text-red-500" />
                <span className="text-xs font-bold text-foreground">التقارير</span>
             </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-5 shadow-sm relative">
          <h2 className="text-sm font-black text-foreground flex items-center gap-2 mb-6 justify-end">
            منحنى المبيعات والمشتريات الشهرية <TrendingUp size={16} className="text-primary" />
          </h2>
          <div className="h-[280px] w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={GEN_AREA_DATA} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPurchases" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} dx={-10} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333', borderRadius: '8px' }} itemStyle={{ color: '#fff' }} />
                <Area type="monotone" dataKey="purchases" name="المشتريات المستلمة" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorPurchases)" />
                <Area type="monotone" dataKey="sales" name="المبيعات المؤكدة" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#3B82F6]"></span>
              <span className="text-xs font-bold text-muted-foreground">المبيعات المؤكدة</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#10b981]"></span>
              <span className="text-xs font-bold text-muted-foreground">المشتريات المستلمة</span>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex flex-col">
          <h2 className="text-sm font-black text-foreground flex items-center justify-end gap-2 mb-2">
            توزيع حصص رأس مال الشركاء <PieChart size={16} className="text-primary" />
          </h2>
          <div className="flex-1 flex flex-col items-center justify-center relative min-h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie data={GEN_PIE_DATA} cx="50%" cy="50%" innerRadius={80} outerRadius={110} paddingAngle={0} dataKey="value" stroke="none">
                  {GEN_PIE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </RechartsPieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[10px] font-bold text-muted-foreground mb-1">رأس المال الإجمالي</span>
              <span className="text-2xl font-black text-foreground flex items-baseline gap-1">
                560,000 <span className="text-sm">ج.م</span>
              </span>
              <span className="text-xs font-black text-primary mt-1 bg-primary/10 px-2 py-0.5 rounded-full">100.0%</span>
            </div>
          </div>
          <div className="flex justify-center mt-2">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#0ea5e9]"></span>
              <span className="text-xs font-bold text-muted-foreground">Abdo Elbanaa</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden mt-6">
        <div className="p-5 border-b border-border flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex flex-wrap items-center gap-4">
             <div className="flex flex-wrap gap-2 border-l border-border pl-4">
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-bg3 transition-colors">
                طباعة <Printer size={14} className="text-blue-500" />
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-bg3 transition-colors">
                PDF <Download size={14} className="text-red-500" />
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-bg3 transition-colors">
                Excel <Box size={14} className="text-green-500" />
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-bg3 transition-colors">
                نسخ <Copy size={14} />
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-muted-foreground">سجلات</span>
              <select className="bg-bg2 border border-border rounded-md px-2 py-1.5 text-xs outline-none w-16 text-center">
                <option>5</option>
                <option>10</option>
              </select>
              <span className="text-xs font-bold text-muted-foreground">عرض</span>
            </div>
            <div className="flex items-center gap-2">
              <input type="text" className="bg-bg2 border border-border rounded-md px-3 py-1.5 text-xs outline-none focus:border-primary w-40" />
              <span className="text-xs font-bold text-muted-foreground">البحث السريع:</span>
            </div>
            <h2 className="text-sm font-black text-foreground flex items-center gap-2 mr-4">
              سجل الحركات المخزنية والتدقيق الأخير <CheckCircle size={18} className="text-primary" /> 
            </h2>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-center">
            <thead className="text-muted-foreground font-bold border-b border-border/50 text-xs">
              <tr>
                <th className="px-6 py-4">التفصيل والبيان</th>
                <th className="px-6 py-4">الرصيد بعد الحركة</th>
                <th className="px-6 py-4">الكمية</th>
                <th className="px-6 py-4">الصنف</th>
                <th className="px-6 py-4">المستودع</th>
                <th className="px-6 py-4 flex items-center justify-center gap-1">التاريخ والوقت <ArrowDown size={12}/></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {GEN_INVENTORY_LOGS.map(log => (
                <tr key={log.id} className="hover:bg-bg3/50 transition-colors">
                  <td className="px-6 py-4 text-muted-foreground text-xs font-bold">{log.reason}</td>
                  <td className="px-6 py-4 font-black text-foreground">{log.balance}</td>
                  <td className="px-6 py-4 font-black text-foreground">{log.qty}</td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-foreground">{log.name}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{log.ref}</p>
                  </td>
                  <td className="px-6 py-4 font-semibold text-foreground text-xs">{log.wh}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-muted-foreground font-medium text-xs">{log.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-border flex justify-between items-center text-xs font-bold text-muted-foreground">
          <span>عرض من 1 إلى 5 من أصل 10 سجل</span>
          <div className="flex gap-1">
            <button className="px-3 py-1.5 rounded-md border border-border hover:bg-bg3 disabled:opacity-50 text-muted-foreground">الأول</button>
            <button className="px-3 py-1.5 rounded-md border border-border hover:bg-bg3 disabled:opacity-50 text-muted-foreground">السابق</button>
            <button className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground font-bold">1</button>
            <button className="px-3 py-1.5 rounded-md border border-border hover:bg-bg3 text-foreground">2</button>
            <button className="px-3 py-1.5 rounded-md border border-border hover:bg-bg3 text-foreground">التالي</button>
            <button className="px-3 py-1.5 rounded-md border border-border hover:bg-bg3 text-foreground">الأخير</button>
          </div>
        </div>
      </div>
      
    </div>
  );
}

function SalesTabContent() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {SALES_KPIS.map((kpi, idx) => (
           <div key={idx} className={`bg-card border ${kpi.isAlert ? 'border-amber-500/50' : 'border-border'} rounded-2xl p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group`}>
             <div className={`absolute top-0 right-0 h-full w-1 ${kpi.isAlert ? 'bg-amber-500' : 'bg-transparent group-hover:bg-primary'} transition-colors`}></div>
             <div className="flex items-start justify-between mb-4">
               <div className={`w-12 h-12 flex items-center justify-center rounded-xl border-2 ${kpi.border} ${kpi.color} bg-card`}>
                 <kpi.icon size={22} strokeWidth={2.5} />
               </div>
             </div>
             <div className="text-right mt-2">
               <p className="text-sm font-bold text-muted-foreground">{kpi.label}</p>
               <div className="flex items-end justify-start gap-1 mt-1">
                 <p className={`text-2xl font-black ${kpi.isAlert ? 'text-amber-500' : 'text-foreground'}`} dir="ltr">{kpi.value}</p>
               </div>
               <p className="text-[10px] font-semibold text-muted-foreground mt-2">{kpi.sub}</p>
             </div>
           </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-6">
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col text-right">
          <h2 className="text-sm font-black text-foreground flex items-center justify-end gap-2 mb-6">
            مرتجع المشتريات المعتمد <ArrowLeftRight size={16} className="text-primary rotate-90" />
          </h2>
          <div className="flex justify-end items-center gap-2">
            <span className="text-red-500 font-black" dir="ltr">0.00 ج.م</span>
            <span className="text-muted-foreground font-bold text-sm">مرتجع المشتريات مع الموردين:</span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col text-right">
          <h2 className="text-sm font-black text-foreground flex items-center justify-end gap-2 mb-6">
            عروض الأسعار والتحويلات <Clock size={16} className="text-primary" />
          </h2>
          <div className="flex justify-end items-center gap-2">
            <span className="font-black text-foreground" dir="rtl">0 عروض معلقة</span>
            <span className="text-muted-foreground font-bold text-sm">عروض معلقة بانتظار العميل:</span>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden mt-6">
        <div className="p-5 border-b border-border flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex flex-wrap items-center gap-4">
             <div className="flex flex-wrap gap-2 border-l border-border pl-4">
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-bg3 transition-colors">
                طباعة <Printer size={14} className="text-blue-500" />
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-bg3 transition-colors">
                PDF <Download size={14} className="text-red-500" />
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-bg3 transition-colors">
                Excel <Box size={14} className="text-green-500" />
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-bg3 transition-colors">
                نسخ <Copy size={14} />
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-muted-foreground">سجلات</span>
              <select className="bg-bg2 border border-border rounded-md px-2 py-1.5 text-xs outline-none w-16 text-center">
                <option>5</option>
                <option>10</option>
              </select>
              <span className="text-xs font-bold text-muted-foreground">عرض</span>
            </div>
            <div className="flex items-center gap-2">
              <input type="text" className="bg-bg2 border border-border rounded-md px-3 py-1.5 text-xs outline-none focus:border-primary w-40" />
              <span className="text-xs font-bold text-muted-foreground">البحث السريع:</span>
            </div>
            <h2 className="text-sm font-black text-foreground flex items-center gap-2 mr-4">
              آخر فواتير المبيعات الصادرة <ReceiptText size={18} className="text-primary" /> 
            </h2>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-center">
            <thead className="text-muted-foreground font-bold border-b border-border/50 text-xs">
              <tr>
                <th className="px-6 py-4">القيمة الإجمالية</th>
                <th className="px-6 py-4">حالة الدفع</th>
                <th className="px-6 py-4">تاريخ البيع</th>
                <th className="px-6 py-4 flex items-center justify-center gap-1">العميل <ArrowDown size={12}/></th>
                <th className="px-6 py-4">رقم المرجع</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {SALES_INVOICES.map(invoice => (
                <tr key={invoice.id} className="hover:bg-bg3/50 transition-colors">
                  <td className="px-6 py-4 font-black text-foreground">{invoice.total}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      invoice.status === 'مسددة' 
                      ? 'bg-emerald-500/10 text-emerald-500' 
                      : 'bg-red-500/10 text-red-500'
                    }`}>
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-muted-foreground font-medium text-xs">{invoice.date}</td>
                  <td className="px-6 py-4 font-bold text-foreground text-xs">{invoice.customer}</td>
                  <td className="px-6 py-4 text-muted-foreground text-xs font-bold">{invoice.ref}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-border flex justify-between items-center text-xs font-bold text-muted-foreground">
          <span>عرض من 1 إلى 5 من أصل 5 سجل</span>
          <div className="flex gap-1">
            <button className="px-3 py-1.5 rounded-md border border-border hover:bg-bg3 disabled:opacity-50 text-muted-foreground">الأول</button>
            <button className="px-3 py-1.5 rounded-md border border-border hover:bg-bg3 disabled:opacity-50 text-muted-foreground">السابق</button>
            <button className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground font-bold">1</button>
            <button className="px-3 py-1.5 rounded-md border border-border hover:bg-bg3 disabled:opacity-50 text-muted-foreground">التالي</button>
            <button className="px-3 py-1.5 rounded-md border border-border hover:bg-bg3 disabled:opacity-50 text-muted-foreground">الأخير</button>
          </div>
        </div>
      </div>

    </div>
  );
}

function DelegatesTabContent() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* ── Top Banner ── */}
      <div className="bg-card border border-border rounded-2xl p-8 flex items-center justify-end gap-6 shadow-sm overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 bg-gradient-to-r from-transparent to-primary"></div>
        <div className="text-right z-10">
          <h2 className="text-xl font-black text-foreground mb-2">لوحة تشغيل ومتابعة المناديب والرحلات</h2>
          <p className="text-sm font-bold text-muted-foreground">
            متابعة لحظية لخطوط سير السيارات، المبيعات المتنقلة، العهد النقدية، والتسويات المالية للرحلات.
          </p>
        </div>
        <div className="w-16 h-16 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/20 z-10 shrink-0">
          <Truck size={32} />
        </div>
      </div>

      {/* ── KPIs ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {DEL_KPIS.map((kpi, idx) => (
           <div key={idx} className="bg-card border border-border rounded-2xl p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
             <div className={`absolute top-0 right-0 h-full w-1 ${kpi.bg} transition-all duration-300 group-hover:w-2`}></div>
             <div className="flex items-center justify-between mb-2">
               <div className={`w-10 h-10 flex items-center justify-center rounded-xl ${kpi.bg} ${kpi.color}`}>
                 <kpi.icon size={20} strokeWidth={2.5} />
               </div>
             </div>
             <div className="text-right flex items-center justify-between">
                <p className="text-xs font-bold text-muted-foreground">{kpi.label}</p>
                <p className="text-2xl font-black text-foreground" dir="ltr">{kpi.value}</p>
             </div>
           </div>
        ))}
      </div>

      {/* ── Trips Table ── */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden mt-6">
        <div className="p-5 border-b border-border flex justify-end items-center">
          <h2 className="text-sm font-black text-foreground flex items-center gap-2 mr-4">
            أحدث رحلات تشغيل المناديب <Activity size={18} className="text-primary" /> 
          </h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-center">
            <thead className="text-muted-foreground font-bold border-b border-border/50 text-xs">
              <tr>
                <th className="px-6 py-4">حالة الرحلة</th>
                <th className="px-6 py-4">العهدة الافتتاحية</th>
                <th className="px-6 py-4">نوع المبيعات</th>
                <th className="px-6 py-4">المندوب</th>
                <th className="px-6 py-4">رقم الرحلة / خط السير</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {DEL_TRIPS.map(trip => (
                <tr key={trip.id} className="hover:bg-bg3/50 transition-colors">
                  <td className="px-6 py-4">
                    <span className={`text-xs font-black px-2 py-1 ${
                      trip.status === 'out_for_delivery' || trip.status === 'draft' ? 'text-amber-500 bg-amber-500/10 rounded-md' : 'text-muted-foreground'
                    }`}>
                      {trip.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-black text-foreground">{trip.custody}</td>
                  <td className="px-6 py-4 font-bold text-foreground text-xs">{trip.type}</td>
                  <td className="px-6 py-4 text-muted-foreground text-xs font-bold">{trip.delegate || "—"}</td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-foreground">{trip.ref}</p>
                    <p className="text-[10px] text-primary font-black mt-0.5">{trip.subRef}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function AccountingDashboardPage() {
  const [activeTab, setActiveTab] = useState("مؤشرات وتشغيل المناديب");

  return (
    <div className="space-y-6 max-w-[1500px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500" dir="rtl">
      
      {/* ── Top Nav Bar Area ── */}
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex items-center gap-3 bg-card border border-border p-1.5 rounded-lg shadow-sm text-sm">
          <div className="flex items-center gap-2 px-3 border-l border-border text-muted-foreground hover:text-foreground cursor-pointer">
            <span className="font-semibold text-primary">الفترة:</span> تصفية سريعة <ChevronDown size={14} />
          </div>
          <div className="flex items-center gap-2 px-3 border-l border-border text-muted-foreground hover:text-foreground cursor-pointer">
            من تاريخ <ArrowLeftRight size={12} className="mx-1" /> إلى تاريخ
          </div>
        </div>
        <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg text-sm font-bold shadow-md shadow-primary/20 flex items-center gap-2">
           <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
           كافة الفروع والمستودعات
        </button>
      </div>

      {/* ── Header Titles ── */}
      <div className="text-right">
        <h1 className="text-2xl font-black text-foreground">
          لوحة القيادة والمؤشرات التحليلية
        </h1>
        <p className="text-sm text-muted-foreground mt-1 font-medium max-w-3xl">
          مرحباً بك في نظام الفارس التجاري الشامل، نظرة عامة متكاملة على أداء النشاط، والتحركات المالية، والمخزون، والصيانة، والشركاء، والموارد البشرية.
        </p>
      </div>

      {/* ── Tabs ── */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {TABS.map(tab => (
          <button
            key={tab.label}
            onClick={() => setActiveTab(tab.label)}
            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === tab.label
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                : "bg-transparent text-muted-foreground hover:bg-white/5 border border-border"
            }`}
          >
            {tab.icon && <tab.icon size={16} />}
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Render Content Based on Active Tab ── */}
      {activeTab === "المالية والحسابات والشركاء" ? <FinancialTabContent /> : 
       activeTab === "التحليلات العامة" ? <GeneralAnalyticsTabContent /> :
       activeTab === "المبيعات والعمليات التجارية" ? <SalesTabContent /> :
       activeTab === "مؤشرات وتشغيل المناديب" ? <DelegatesTabContent /> :
       <div className="flex items-center justify-center h-40 text-muted-foreground font-bold">هذا القسم قيد التطوير...</div>}

    </div>
  );
}
