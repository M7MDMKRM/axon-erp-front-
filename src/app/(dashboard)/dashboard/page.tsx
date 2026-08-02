"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  TrendingUp, Truck, Receipt, Coins, Wallet, Package, Box, CheckCircle,
  MonitorSmartphone, ShoppingCart, ShoppingBag, Banknote, Plus, SlidersHorizontal, ArrowLeftRight, Users,
  Printer, Download, Copy, Calendar, Wrench, FileText, Briefcase, AlertTriangle, Scale, 
  BarChart4, Tag, Database, Activity, Calculator, UserCheck, PieChart as PieChartIcon
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

import AccountingDashboardPage from "../accounting/dashboard/page";
import CashierDashboardPage from "../cashier/dashboard/page";
import WarehouseDashboardPage from "../warehouse/dashboard/page";
import HRDashboardPage from "../hr/dashboard/page";
import TechnicianDashboardPage from "../technician/dashboard/page";
import AuditorDashboardPage from "../auditor/page";
import SalesmanDashboardPage from "../salesman/page";
import CrmDashboardPage from "../crm/page";

// ── Mock Data ────────────────────────────────────────────────────────────────
const AREA_DATA = [
  { name: "2026-03", sales: 25000, purchases: 15000 },
  { name: "2026-04", sales: 140000, purchases: 120000 },
  { name: "2026-05", sales: 135000, purchases: 130000 },
  { name: "2026-06", sales: 132000, purchases: 130000 },
];

const PIE_DATA = [
  { name: "الأستاذ خالد الفارس", value: 60, color: "#C2102A" },
  { name: "المهندس أحمد البنا", value: 40, color: "#0A1A24" },
];

const INVENTORY_LOGS = [
  { id: 1, name: "كاميرا هكفيجن IP بدقة 4 ميجابكسل", ref: "HK-IPCAM-4MP", wh: "المستودع الرئيسي", date: "2026-06-30 10:53", qty: "-5.0", balance: "130.0", reason: "مبيعات فاتورة رقم INV-20260630-3674" },
  { id: 2, name: "كاميرا هكفيجن IP بدقة 4 ميجابكسل", ref: "HK-IPCAM-4MP", wh: "المستودع الرئيسي", date: "2026-06-30 10:53", qty: "-3.0", balance: "128.0", reason: "تسجيل بضاعة تالفة رقم DMG-20260630-0157" },
  { id: 3, name: "كاميرا هكفيجن IP بدقة 4 ميجابكسل", ref: "HK-IPCAM-4MP", wh: "المستودع الرئيسي", date: "2026-06-30 09:59", qty: "-3.0", balance: "129.0", reason: "تسجيل بضاعة تالفة رقم DMG-20260630-2183" },
  { id: 4, name: "كاميرا هكفيجن IP بدقة 4 ميجابكسل", ref: "HK-IPCAM-4MP", wh: "المستودع الرئيسي", date: "2026-06-30 09:50", qty: "-5.0", balance: "130.0", reason: "مبيعات فاتورة رقم INV-20260630-4946" },
  { id: 5, name: "كاميرا هكفيجن IP بدقة 4 ميجابكسل", ref: "HK-IPCAM-4MP", wh: "المستودع الرئيسي", date: "2026-06-30 09:50", qty: "-3.0", balance: "129.0", reason: "تسجيل بضاعة تالفة رقم DMG-20260630-0551" },
];

// ── Components ───────────────────────────────────────────────────────────────
function MetricCard({ title, value, subtitle, icon: Icon, color, trend, reverseLayout }: any) {
  let colorClass = "text-primary bg-primary/10";
  if (color === "red") colorClass = "text-red-500 bg-red-500/10";
  if (color === "green") colorClass = "text-green-500 bg-green-500/10";
  if (color === "blue") colorClass = "text-blue-500 bg-blue-500/10";
  if (color === "alert") colorClass = "text-red-hot bg-red-hot/10";

  let trendClass = "text-muted-foreground";
  if (trend === "up") trendClass = "text-primary";
  if (trend === "down") trendClass = "text-red-hot";
  if (trend === "alert") trendClass = "text-red-hot";

  return (
    <div className="bg-card border border-border rounded-xl p-5 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 ease-out group flex flex-col justify-between cursor-default relative overflow-hidden">
      <div className={`flex justify-between items-start ${reverseLayout ? 'flex-row-reverse' : ''}`}>
        <div className={`p-3 rounded-xl ${colorClass} group-hover:scale-110 transition-transform duration-300`}>
          <Icon size={24} strokeWidth={2.5} />
        </div>
        <div className={`text-left rtl:text-right flex-1 ${reverseLayout ? 'ml-4' : ''}`}>
          <p className="text-sm font-semibold text-muted-foreground">{title}</p>
          <p className={`text-2xl font-black mt-1 tracking-tight ${trend === 'alert' ? 'text-red-hot' : 'text-foreground'}`}>{value}</p>
        </div>
      </div>
      <div className={`mt-4 pt-3 border-t border-border flex items-center ${reverseLayout ? 'justify-end' : 'justify-start'}`}>
        <span className={`text-xs font-bold ${trendClass}`}>
          {subtitle}
        </span>
      </div>
      {/* Decorative edge line */}
      <div className={`absolute top-0 right-0 h-full w-1 ${trend === 'alert' ? 'bg-red-hot' : 'bg-transparent group-hover:bg-primary'} transition-colors`}></div>
    </div>
  );
}

function ShortcutBtn({ title, icon: Icon, bg }: any) {
  return (
    <button className={`flex flex-col items-center justify-center gap-2.5 p-4 rounded-xl border ${bg ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20 hover:bg-primary/90' : 'bg-card border-border text-foreground hover:bg-bg3 hover:border-primary/50'} hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ease-out flex-1 min-w-[120px]`}>
      <Icon size={24} className={bg ? "text-white" : "text-primary"} strokeWidth={2} />
      <span className="text-sm font-bold whitespace-nowrap">{title}</span>
    </button>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("التحليلات العامة");
  const [userRole, setUserRole] = useState<string | null>(null);
  const [roleLoaded, setRoleLoaded] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("axon_user");
    if (storedUser) {
      try {
        setUserRole(JSON.parse(storedUser).role);
      } catch (e) {
        console.error("Failed to parse user role");
      }
    }
    setRoleLoaded(true);
  }, []);

  // Wait until role is loaded from localStorage
  if (!roleLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-muted-foreground text-sm">جاري تحميل النظام...</p>
        </div>
      </div>
    );
  }

  // Show Accounting Dashboard for ACCOUNTANT role
  if (userRole === "ACCOUNTANT") {
    return <AccountingDashboardPage />;
  }

  // Show Cashier Dashboard for CASHIER role
  if (userRole === "CASHIER") {
    return <CashierDashboardPage />;
  }

  // Show Warehouse Dashboard for STOREKEEPER role
  if (userRole === "STOREKEEPER") {
    return <WarehouseDashboardPage />;
  }

  // Show HR Dashboard for HR role
  if (userRole === "HR") {
    return <HRDashboardPage />;
  }

  // Show Technician Dashboard for TECHNICIAN role
  if (userRole === "TECHNICIAN") {
    return <TechnicianDashboardPage />;
  }

  // Show Auditor Dashboard for VIEWER (مراجع الحسابات) role
  if (userRole === "VIEWER") {
    return <AuditorDashboardPage />;
  }

  // Show Salesman Dashboard for SALESMAN (مندوب المبيعات) role
  if (userRole === "SALESMAN") {
    return <SalesmanDashboardPage />;
  }

  // Show CRM Dashboard for CRM role
  if (userRole === "CRM") {
    return <CrmDashboardPage />;
  }

  const tabs = [
    { name: "التحليلات العامة", icon: BarChart4 },
    { name: "المبيعات والعمليات التجارية", icon: Tag },
    { name: "المستودعات والمخازن", icon: Database },
    { name: "مركز الخدمة والصيانة", icon: Wrench },
    { name: "المالية والحسابات والشركاء", icon: Calculator },
    { name: "رأس المال البشري و PMO", icon: UserCheck },
  ];

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header and Tabs */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-foreground">لوحة القيادة والمؤشرات التحليلية</h1>
            <p className="text-sm text-muted-foreground mt-1 font-medium">مرحباً بك في نظام الفارس التجاري الشامل. نظرة عامة متكاملة على أداء النشاط، والتحركات المالية، والمخزون، والصيانة، والشركاء، والموارد البشرية.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center bg-card border border-border rounded-md p-1.5 px-4 text-sm font-semibold shadow-sm">
              <Calendar size={16} className="text-primary ml-2" />
              <span className="text-muted-foreground ml-2">الفترة:</span>
              <span className="text-primary mr-1 cursor-pointer hover:underline">تصفية سريعة</span>
              <span className="mx-3 text-border">|</span>
              <span className="text-muted-foreground mx-2 cursor-pointer hover:text-foreground transition-colors">من تاريخ</span>
              <ArrowLeftRight size={14} className="text-muted-foreground mx-1" />
              <span className="text-muted-foreground mx-2 cursor-pointer hover:text-foreground transition-colors">إلى تاريخ</span>
            </div>
            <button className="bg-primary text-white px-5 py-2.5 rounded-md text-sm font-bold shadow-md hover:bg-primary/90 transition-all">
              كافة الفروع والمستودعات
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mt-2">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-bold border transition-all ${
                activeTab === tab.name 
                ? 'bg-primary border-primary text-white shadow-sm' 
                : 'bg-card border-border text-muted-foreground hover:bg-bg3 hover:text-foreground'
              }`}
            >
              <tab.icon size={16} />
              {tab.name}
            </button>
          ))}
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="صافي المبيعات" value="422,889.70" subtitle="الفواتير المؤكدة للفترة" icon={TrendingUp} color="primary" trend="up" reverseLayout={true} />
        <MetricCard title="توريدات المشتريات" value="404,800.00" subtitle="المستلمة من الموردين" icon={Truck} color="primary" trend="none" reverseLayout={true} />
        <MetricCard title="الأرباح التشغيلية المقدرة" value="3,932.70" subtitle="# ربح تشغيلي موجب" icon={Coins} color="primary" trend="up" reverseLayout={true} />
        <MetricCard title="أصناف ناقصة بالمستودع" value="0 أصناف" subtitle="تحتاج إلى إعادة طلب" icon={AlertTriangle} color="alert" trend="alert" reverseLayout={true} />
      </div>

      {/* Shortcuts */}
      <div className="space-y-4">
        <h2 className="text-sm font-black text-foreground flex items-center gap-2">
          <Activity size={18} className="text-primary" />
          لوحة الإجراءات السريعة والاختصارات
        </h2>
        <div className="flex flex-wrap gap-3">
          <ShortcutBtn title="شاشة POS" icon={MonitorSmartphone} bg={true} />
          <ShortcutBtn title="فاتورة بيع" icon={ShoppingCart} />
          <ShortcutBtn title="فاتورة شراء" icon={Truck} />
          <ShortcutBtn title="تذاكر الصيانة" icon={Wrench} />
          <ShortcutBtn title="الموظفون" icon={Users} />
          <ShortcutBtn title="الموردين" icon={Scale} />
          <ShortcutBtn title="التقارير" icon={FileText} />
          <ShortcutBtn title="الشركاء" icon={Briefcase} />
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Pie Chart */}
        <div className="lg:col-span-1 bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 relative flex flex-col">
          <h2 className="text-sm font-black text-foreground flex items-center gap-2 mb-2">
            <PieChartIcon size={18} className="text-primary" />
            توزيع حصص رأس مال الشركاء
          </h2>
          <div className="flex-1 min-h-[250px] relative mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={PIE_DATA}
                  cx="50%" cy="50%"
                  innerRadius={70} outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                  animationDuration={1000}
                >
                  {PIE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg2)', borderColor: 'var(--border)', borderRadius: '12px' }}
                  itemStyle={{ color: 'var(--foreground)' }}
                  formatter={(value: any) => [`${value}%`, 'الحصة']}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Custom Center Label */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
               <p className="text-[11px] font-bold text-muted-foreground">رأس المال الإجمالي</p>
               <p className="text-lg font-black text-foreground mt-1">250,000 ج.م</p>
            </div>
          </div>
          <div className="flex justify-between w-full mt-6 px-4">
             {PIE_DATA.map(d => (
                <div key={d.name} className="flex flex-col items-center gap-1">
                  <span className="text-xs font-bold text-muted-foreground">{d.name}</span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: d.color }} />
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Area Chart */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col">
          <h2 className="text-sm font-black text-foreground flex items-center gap-2 mb-6">
            <TrendingUp size={18} className="text-primary" />
            منحنى المبيعات والمشتريات الشهرية
          </h2>
          <div className="flex-1 min-h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={AREA_DATA} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C2102A" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#C2102A" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPurchases" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.6} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 12, fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 12, fontWeight: 600 }} dx={-10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg2)', borderColor: 'var(--border)', borderRadius: '12px', color: 'var(--foreground)' }}
                  itemStyle={{ fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="sales" name="المشتريات المؤكدة" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorPurchases)" animationDuration={1500} />
                <Area type="monotone" dataKey="purchases" name="المبيعات المستلمة" stroke="#C2102A" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" animationDuration={1500} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-8 mt-4 pt-4 border-t border-border">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-primary shadow-sm" />
                <span className="text-xs font-bold text-muted-foreground">المبيعات المستلمة</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500 shadow-sm" />
                <span className="text-xs font-bold text-muted-foreground">المشتريات المؤكدة</span>
              </div>
          </div>
        </div>
      </div>

      {/* Inventory Logs Table */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden mt-6">
        <div className="p-5 border-b border-border flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h2 className="text-sm font-black text-foreground flex items-center gap-2">
            <CheckCircle size={18} className="text-primary" /> سجل الحركات المخزنية والتدقيق الأخير
          </h2>
          <div className="flex flex-wrap items-center gap-4">
             <div className="flex items-center gap-2">
               <span className="text-xs font-bold text-muted-foreground">البحث السريع:</span>
               <input type="text" className="bg-bg2 border border-border rounded-md px-3 py-1.5 text-xs outline-none focus:border-primary" />
             </div>
             <div className="flex items-center gap-2">
               <span className="text-xs font-bold text-muted-foreground">عرض:</span>
               <select className="bg-bg2 border border-border rounded-md px-2 py-1.5 text-xs outline-none">
                 <option>5</option>
                 <option>10</option>
               </select>
               <span className="text-xs font-bold text-muted-foreground">سجلات</span>
             </div>
             <div className="flex flex-wrap gap-2 border-r border-border pr-4 rtl:border-l rtl:border-r-0 rtl:pl-4 rtl:pr-0">
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-bg3 transition-colors">
                <Copy size={14} /> نسخ
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-green-500/30 text-xs font-bold text-green-500 hover:bg-green-500/10 transition-colors">
                <Box size={14} /> Excel
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-primary/30 text-xs font-bold text-primary hover:bg-primary/10 transition-colors">
                <Download size={14} /> PDF
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-blue-500/30 text-xs font-bold text-blue-500 hover:bg-blue-500/10 transition-colors">
                <Printer size={14} /> طباعة
              </button>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left rtl:text-right">
            <thead className="bg-bg3 text-muted-foreground font-bold border-b border-border text-xs">
              <tr>
                <th className="px-6 py-4">التاريخ والوقت</th>
                <th className="px-6 py-4">المستودع</th>
                <th className="px-6 py-4">الصنف</th>
                <th className="px-6 py-4 text-center">الكمية</th>
                <th className="px-6 py-4 text-center">الرصيد بعد الحركة</th>
                <th className="px-6 py-4">التفصيل والبيان</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {INVENTORY_LOGS.map(log => (
                <tr key={log.id} className="hover:bg-bg3/50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap text-muted-foreground font-medium">{log.date}</td>
                  <td className="px-6 py-4 font-semibold text-foreground">{log.wh}</td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-foreground">{log.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{log.ref}</p>
                  </td>
                  <td className="px-6 py-4 text-center font-black text-foreground">
                    {log.qty}
                  </td>
                  <td className="px-6 py-4 text-center font-black text-foreground">{log.balance}</td>
                  <td className="px-6 py-4 text-muted-foreground text-xs font-bold">{log.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-border flex justify-between items-center text-xs font-bold text-muted-foreground bg-bg3/30">
          <span>عرض من 1 إلى 5 من أصل 15 سجل</span>
          <div className="flex gap-1">
            <button className="px-3 py-1.5 rounded-md border border-border hover:bg-bg3 disabled:opacity-50">الأول</button>
            <button className="px-3 py-1.5 rounded-md border border-border hover:bg-bg3 disabled:opacity-50">السابق</button>
            <button className="px-3 py-1.5 rounded-md bg-primary text-white">1</button>
            <button className="px-3 py-1.5 rounded-md border border-border hover:bg-bg3">2</button>
            <button className="px-3 py-1.5 rounded-md border border-border hover:bg-bg3">3</button>
            <button className="px-3 py-1.5 rounded-md border border-border hover:bg-bg3">التالي</button>
            <button className="px-3 py-1.5 rounded-md border border-border hover:bg-bg3">الأخير</button>
          </div>
        </div>
      </div>
      
      <div className="mt-8 text-center pb-4">
        <p className="text-xs text-muted-foreground font-medium">© 2026 نظام Axon ERP - جميع الحقوق محفوظة</p>
      </div>
    </div>
  );
}
