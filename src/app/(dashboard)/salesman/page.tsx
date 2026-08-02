"use client";

import React from "react";
import { 
  TrendingUp,
  Target,
  Users,
  Wallet,
  ShoppingCart,
  Receipt,
  UserPlus,
  PackageSearch,
  MapPin,
  Undo2,
  PieChart as PieChartIcon,
  BarChart4,
  Clock,
  CheckCircle,
  FileText,
  Printer,
  Download,
  AlertTriangle,
  Briefcase,
  ClipboardList
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

const tabs = [
  { name: "المبيعات والتحصيل", icon: Wallet, active: true },
  { name: "العملاء والزيارات الميدانية", icon: MapPin },
  { name: "الأهداف والعمولات", icon: Target },
  { name: "المنتجات والمخزون", icon: PackageSearch },
];

const quickActions = [
  { name: "فاتورة بيع", icon: ShoppingCart, bg: "bg-primary", text: "text-white" },
  { name: "عرض سعر", icon: FileText, text: "text-blue-500" },
  { name: "تسجيل زيارة", icon: MapPin, text: "text-green-600" },
  { name: "إضافة عميل", icon: UserPlus, text: "text-purple-500" },
  { name: "استعلام رصيد", icon: PackageSearch, text: "text-slate-400" },
  { name: "مرتجع مبيعات", icon: Undo2, text: "text-red-500" },
];

const barData = [
  { name: "الأسبوع 1", sales: 45000, target: 50000 },
  { name: "الأسبوع 2", sales: 62000, target: 50000 },
  { name: "الأسبوع 3", sales: 30000, target: 50000 },
  { name: "الأسبوع 4", sales: 75000, target: 50000 },
];

const pieData = [
  { name: "كاميرات مراقبة", value: 120000, color: "#C2102A" }, 
  { name: "أجهزة حضور وانصراف", value: 55000, color: "#F59E0B" },
  { name: "سنترالات وشبكات", value: 37000, color: "#3B82F6" },
];

const recentActivity = [
  { time: "14:30 2026-07-14", customer: "مؤسسة النور الذهبي", type: "فاتورة بيع", ref: "#INV-9024", amount: "15,400 ج.م", status: "بانتظار التحصيل", statusColor: "text-yellow-500", bg: "bg-yellow-500/10" },
  { time: "11:15 2026-07-14", customer: "شركة الأفق الحديثة", type: "زيارة ميدانية", ref: "#VST-118", amount: "-", status: "مكتملة", statusColor: "text-green-500", bg: "bg-green-500/10" },
  { time: "09:00 2026-07-14", customer: "مدارس المستقبل", type: "عرض سعر", ref: "#QT-409", amount: "42,000 ج.م", status: "قيد المراجعة", statusColor: "text-blue-500", bg: "bg-blue-500/10" },
  { time: "16:45 2026-07-13", customer: "فندق البحر الأحمر", type: "فاتورة بيع", ref: "#INV-9020", amount: "8,500 ج.م", status: "مدفوعة", statusColor: "text-green-500", bg: "bg-green-500/10" },
  { time: "13:20 2026-07-13", customer: "صيدليات الشفاء", type: "مرتجع مبيعات", ref: "#RTN-105", amount: "1,200 ج.م", status: "مكتمل", statusColor: "text-red-500", bg: "bg-red-500/10" },
];

export default function SalesmanDashboard() {
  return (
    <div className="min-h-screen bg-background p-6 font-sans flex flex-col gap-6" dir="rtl">
      
      {/* Header Section */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-foreground">لوحة أداء المبيعات والمندوبين</h1>
        <p className="text-sm text-muted-foreground">
          مرحباً بك! هذه اللوحة مخصصة لمتابعة مبيعاتك الشخصية، تحقيق الأهداف، وجدولة زيارات العملاء وعروض الأسعار.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-2">
        {tabs.map((tab, idx) => (
          <button
            key={idx}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
              tab.active
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-foreground border-border hover:bg-muted"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.name}
          </button>
        ))}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Personal Sales */}
        <div className="bg-card rounded-xl border border-border p-4 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:border-primary/50 transition-all">
          <div className="absolute top-0 right-0 w-full h-1 bg-primary"></div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm font-medium text-muted-foreground">مبيعاتي هذا الشهر</span>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-2xl font-bold text-foreground">212,000 ج.م</span>
            <span className="text-xs font-medium text-primary">إجمالي فواتير المبيعات المعتمدة</span>
          </div>
        </div>

        {/* Target Achievement */}
        <div className="bg-card rounded-xl border border-border p-4 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:border-green-500/50 transition-all">
          <div className="absolute top-0 right-0 w-full h-1 bg-green-500"></div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm font-medium text-muted-foreground">نسبة تحقيق الهدف (Target)</span>
            <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
              <Target className="w-5 h-5" />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-2xl font-bold text-green-600">84.8%</span>
            <span className="text-xs font-medium text-green-600 bg-green-500/10 w-fit px-2 py-0.5 rounded-full">الهدف: 250,000 ج.م</span>
          </div>
        </div>

        {/* Daily Visits */}
        <div className="bg-card rounded-xl border border-border p-4 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:border-blue-500/50 transition-all">
          <div className="absolute top-0 right-0 w-full h-1 bg-blue-500"></div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm font-medium text-muted-foreground">زيارات ومتابعة العملاء</span>
            <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-2xl font-bold text-blue-600">43 زيارة</span>
            <span className="text-xs font-medium text-blue-500">خلال الشهر الجاري</span>
          </div>
        </div>

        {/* Pending Collections */}
        <div className="bg-card rounded-xl border border-border p-4 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:border-yellow-500/50 transition-all">
          <div className="absolute top-0 right-0 w-full h-1 bg-yellow-500"></div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm font-medium text-muted-foreground">فواتير بانتظار التحصيل</span>
            <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500">
              <Wallet className="w-5 h-5" />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-2xl font-bold text-yellow-500">24,500 ج.م</span>
            <span className="text-xs font-medium text-yellow-600 bg-yellow-500/10 w-fit px-2 py-0.5 rounded-full">يتطلب المتابعة مع 3 عملاء</span>
          </div>
        </div>
      </div>

      {/* Quick Actions & Shortcuts */}
      <div className="flex flex-col gap-3 mt-2">
        <div className="flex items-center gap-2 text-foreground font-semibold">
          <Briefcase className="w-5 h-5 text-primary" />
          <h2>إجراءات البيع السريعة</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickActions.map((action, idx) => (
            <button
              key={idx}
              className={`flex flex-col items-center justify-center gap-3 p-4 rounded-xl border border-border transition-all hover:-translate-y-1 hover:shadow-md ${
                action.bg ? action.bg : "bg-card"
              } ${action.bg ? "border-transparent" : "hover:border-primary/30"}`}
            >
              <action.icon className={`w-8 h-8 ${action.text}`} />
              <span className={`text-sm font-medium ${action.bg ? "text-white" : "text-foreground"}`}>
                {action.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-2">
        {/* Pie Chart: Products Breakdown */}
        <div className="bg-card rounded-xl border border-border p-6 flex flex-col gap-4 shadow-sm lg:col-span-1">
          <div className="flex items-center gap-2 font-semibold">
            <PieChartIcon className="w-5 h-5 text-yellow-500" />
            <h2>توزيع المبيعات حسب القسم</h2>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center relative min-h-[250px]">
             <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'var(--bg2)', borderColor: 'var(--border)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--foreground)' }}
                  formatter={(value) => [`${value.toLocaleString()} ج.م`, 'المبيعات']}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Legend */}
            <div className="w-full flex flex-col gap-2 mt-4">
              {pieData.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></span>
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="font-semibold text-foreground">{item.value.toLocaleString()} ج.م</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bar Chart: Sales vs Target */}
        <div className="bg-card rounded-xl border border-border p-6 flex flex-col gap-4 shadow-sm lg:col-span-2">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 font-semibold">
              <BarChart4 className="w-5 h-5 text-primary" />
              <h2>مؤشر المبيعات الأسبوعي مقابل الهدف</h2>
            </div>
            <div className="flex gap-4 text-xs font-medium">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
                <span className="text-muted-foreground">المبيعات المحققة</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-border"></div>
                <span className="text-muted-foreground">الهدف المطلوب (Target)</span>
              </div>
            </div>
          </div>
          <div className="flex-1 min-h-[250px] mt-4">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }} barGap={0} barCategoryGap="20%">
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.5} />
                <XAxis dataKey="name" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} dx={-10} />
                <RechartsTooltip
                  cursor={{ fill: 'var(--muted)', opacity: 0.1 }}
                  contentStyle={{ backgroundColor: 'var(--bg2)', borderColor: 'var(--border)', borderRadius: '8px' }}
                  itemStyle={{ fontWeight: 'bold', color: 'var(--foreground)' }}
                />
                <Bar dataKey="target" name="الهدف" fill="var(--border)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="sales" name="المبيعات" fill="var(--primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-card rounded-xl border border-border p-6 flex flex-col gap-6 shadow-sm mt-2">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div className="flex items-center gap-2 font-semibold">
            <ClipboardList className="w-5 h-5 text-primary" />
            <h2>سجل نشاط المندوب (فواتير وزيارات)</h2>
          </div>
          <div className="flex gap-4 items-center">
            <div className="flex items-center gap-2">
              <label className="text-sm text-muted-foreground">البحث السريع:</label>
              <input type="text" className="h-9 w-64 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary" placeholder="اسم العميل، رقم الفاتورة..." />
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-border bg-card hover:bg-muted text-foreground transition-colors">
                <Printer className="w-3.5 h-3.5 text-blue-500" /> طباعة
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm text-right">
            <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
              <tr>
                <th className="px-4 py-3 whitespace-nowrap">التاريخ والوقت</th>
                <th className="px-4 py-3 whitespace-nowrap">اسم العميل / الجهة</th>
                <th className="px-4 py-3 whitespace-nowrap">نوع العملية</th>
                <th className="px-4 py-3 whitespace-nowrap">رقم المرجع</th>
                <th className="px-4 py-3 whitespace-nowrap">القيمة</th>
                <th className="px-4 py-3 whitespace-nowrap text-center">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentActivity.map((log, idx) => (
                <tr key={idx} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 text-muted-foreground text-xs font-medium">{log.time}</td>
                  <td className="px-4 py-3 font-bold">{log.customer}</td>
                  <td className="px-4 py-3 font-semibold text-foreground">{log.type}</td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">{log.ref}</td>
                  <td className="px-4 py-3 font-bold">{log.amount}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-bold ${log.bg} ${log.statusColor}`}>
                      {log.status === 'مدفوعة' && <CheckCircle className="w-3 h-3 ml-1" />}
                      {log.status === 'بانتظار التحصيل' && <Clock className="w-3 h-3 ml-1" />}
                      {log.status === 'مكتملة' && <CheckCircle className="w-3 h-3 ml-1" />}
                      {log.status === 'مكتمل' && <CheckCircle className="w-3 h-3 ml-1" />}
                      {log.status === 'قيد المراجعة' && <AlertTriangle className="w-3 h-3 ml-1" />}
                      {log.status}
                    </span>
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
