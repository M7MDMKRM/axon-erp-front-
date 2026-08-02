"use client";

import React from "react";
import { 
  FileSignature,
  FileCheck,
  AlertTriangle,
  Scale,
  ClipboardList,
  ShieldAlert,
  DatabaseZap,
  Landmark,
  FileX,
  History,
  Activity,
  UserCog,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  CheckCircle,
  Clock,
  Printer,
  Download,
  FileText
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

const tabs = [
  { name: "التدقيق المالي والمحاسبي", icon: Landmark, active: true },
  { name: "تدقيق المخزون والحركات", icon: DatabaseZap },
  { name: "سجلات النظام وصلاحيات المستخدمين", icon: UserCog },
  { name: "الضرائب والزكاة", icon: Scale },
];

const quickActions = [
  { name: "ميزان المراجعة", icon: Scale, bg: "bg-primary", text: "text-white" },
  { name: "القيود اليومية", icon: ClipboardList, text: "text-blue-500" },
  { name: "دفتر الأستاذ", icon: BookIcon, text: "text-green-600" }, // Reusing another icon or create custom
  { name: "نشاط المستخدمين", icon: History, text: "text-slate-400" },
  { name: "فواتير ملغاة", icon: FileX, text: "text-red-hot" },
  { name: "مطابقة المخزون", icon: FileCheck, text: "text-green-500" },
];

function BookIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </svg>
  );
}

const areaData = [
  { name: "01 يوليو", audited: 120, unaudited: 45 },
  { name: "02 يوليو", audited: 150, unaudited: 60 },
  { name: "03 يوليو", audited: 180, unaudited: 40 },
  { name: "04 يوليو", audited: 210, unaudited: 80 },
  { name: "05 يوليو", audited: 190, unaudited: 30 },
  { name: "06 يوليو", audited: 240, unaudited: 15 },
];

const pieData = [
  { name: "تنبيهات أمنية (صلاحيات)", value: 15, color: "#C2102A" }, 
  { name: "تنبيهات مالية (تعديل قيود)", value: 45, color: "#F59E0B" },
  { name: "تنبيهات مخزنية (نواقص)", value: 40, color: "#3B82F6" },
];

const auditLogs = [
  { time: "10:53 2026-07-06", user: "محمد مكرم (مدير)", action: "تعديل قيد يومية", status: "بانتظار المراجعة", statusColor: "text-yellow-500", details: "تم تعديل مبلغ القيد رقم #JE-4092 من 5000 إلى 4500" },
  { time: "09:15 2026-07-06", user: "أحمد البنا (محاسب)", action: "إلغاء فاتورة مبيعات", status: "تمت المراجعة", statusColor: "text-green-500", details: "إلغاء فاتورة رقم #INV-9021 لخطأ في التسعير" },
  { time: "16:27 2026-07-05", user: "محمود السعيد (أمين مستودع)", action: "تسوية عجز مخزون", status: "مرفوض", statusColor: "text-red-hot", details: "تسوية عجز 5 حبات من صنف كابل شبكات - مرفوض لنقص المستندات" },
  { time: "14:20 2026-07-05", user: "النظام (تلقائي)", action: "إغلاق وردية كاشير", status: "تمت المراجعة", statusColor: "text-green-500", details: "إغلاق وردية رقم #SH-102 بعجز مقداره 15.5 ج.م" },
  { time: "11:00 2026-07-05", user: "محمد مكرم (مدير)", action: "منح صلاحية استثنائية", status: "تنبيه أمني", statusColor: "text-red-hot", details: "منح صلاحية 'اعتماد الخصومات' للمستخدم 'أحمد البنا'" },
];

export default function AuditorDashboard() {
  return (
    <div className="min-h-screen bg-background p-6 font-sans flex flex-col gap-6" dir="rtl">
      
      {/* Header Section */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-foreground">لوحة الرقابة والتدقيق الشاملة</h1>
        <p className="text-sm text-muted-foreground">
          مرحباً بك في لوحة المراجع. نظرة عامة على القيود المعلقة، التنبيهات الأمنية والمالية، ومطابقات النظام.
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
        {/* Pending Entries */}
        <div className="bg-card rounded-xl border border-border p-4 flex flex-col justify-between shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-1 bg-yellow-500"></div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm font-medium text-muted-foreground">قيود بانتظار المراجعة</span>
            <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-2xl font-bold text-yellow-500">42 قيد</span>
            <span className="text-xs font-medium text-yellow-600">غير معتمد حتى الآن</span>
          </div>
        </div>

        {/* System Alerts */}
        <div className="bg-card rounded-xl border border-border p-4 flex flex-col justify-between shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-1 bg-red-hot"></div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm font-medium text-muted-foreground">تنبيهات النظام الخطرة</span>
            <div className="w-10 h-10 rounded-full bg-red-hot/10 flex items-center justify-center text-red-hot">
              <ShieldAlert className="w-5 h-5" />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-2xl font-bold text-red-hot">7 تنبيهات</span>
            <span className="text-xs font-medium text-red-hot bg-red-hot/10 w-fit px-2 py-0.5 rounded-full">تتطلب تدخلاً فورياً</span>
          </div>
        </div>

        {/* Reconciliation Status */}
        <div className="bg-card rounded-xl border border-border p-4 flex flex-col justify-between shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-1 bg-primary"></div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm font-medium text-muted-foreground">مطابقة الخزينة والبنوك</span>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Scale className="w-5 h-5" />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-2xl font-bold text-foreground">-15.5 ج.م</span>
            <span className="text-xs font-medium text-primary">عجز في تسوية وردية #102</span>
          </div>
        </div>

        {/* Daily Transactions */}
        <div className="bg-card rounded-xl border border-border p-4 flex flex-col justify-between shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-1 bg-green-500"></div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm font-medium text-muted-foreground">الحركات المدققة اليوم</span>
            <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
              <FileSignature className="w-5 h-5" />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-2xl font-bold text-green-600">240 حركة</span>
            <span className="text-xs font-medium text-green-600">من أصل 255 حركة مالية</span>
          </div>
        </div>
      </div>

      {/* Quick Actions & Shortcuts */}
      <div className="flex flex-col gap-3 mt-2">
        <div className="flex items-center gap-2 text-foreground font-semibold">
          <Activity className="w-5 h-5 text-primary" />
          <h2>أدوات الرقابة السريعة</h2>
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
        {/* Pie Chart: Alerts Classification */}
        <div className="bg-card rounded-xl border border-border p-6 flex flex-col gap-4 shadow-sm lg:col-span-1">
          <div className="flex items-center gap-2 font-semibold">
            <AlertTriangle className="w-5 h-5 text-yellow-500" />
            <h2>تصنيف التنبيهات للشهر الحالي</h2>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center relative min-h-[250px]">
             <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg2)', borderColor: 'var(--border)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--foreground)' }}
                  formatter={(value) => [`${value} تنبيه`, 'العدد']}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-bold text-foreground">100</span>
              <span className="text-xs text-muted-foreground mt-1">إجمالي التنبيهات</span>
            </div>
          </div>
        </div>

        {/* Line Chart: Audited vs Unaudited */}
        <div className="bg-card rounded-xl border border-border p-6 flex flex-col gap-4 shadow-sm lg:col-span-2">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 font-semibold">
              <LineChartIcon className="w-5 h-5 text-primary" />
              <h2>حجم الحركات (المدققة مقابل غير المدققة)</h2>
            </div>
            <div className="flex gap-4 text-xs font-medium">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                <span className="text-muted-foreground">حركات مدققة</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                <span className="text-muted-foreground">قيد الانتظار</span>
              </div>
            </div>
          </div>
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={areaData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAudited" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorUnaudited" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.5} />
                <XAxis dataKey="name" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} dx={-10} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'var(--bg2)', borderColor: 'var(--border)', borderRadius: '8px' }}
                  itemStyle={{ fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="audited" name="مدققة" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorAudited)" />
                <Area type="monotone" dataKey="unaudited" name="بانتظار المراجعة" stroke="#F59E0B" strokeWidth={3} fillOpacity={1} fill="url(#colorUnaudited)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-card rounded-xl border border-border p-6 flex flex-col gap-6 shadow-sm mt-2">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div className="flex items-center gap-2 font-semibold">
            <ClipboardList className="w-5 h-5 text-primary" />
            <h2>سجل الرقابة وتدقيق النظام الأخير</h2>
          </div>
          <div className="flex gap-4 items-center">
            <div className="flex items-center gap-2">
              <label className="text-sm text-muted-foreground">البحث السريع:</label>
              <input type="text" className="h-9 w-64 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary" placeholder="ابحث برقم القيد، المستخدم..." />
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-border bg-card hover:bg-muted text-foreground transition-colors">
                <Printer className="w-3.5 h-3.5 text-blue-500" /> طباعة
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-border bg-card hover:bg-muted text-foreground transition-colors">
                <FileText className="w-3.5 h-3.5 text-red-500" /> PDF
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-border bg-card hover:bg-muted text-foreground transition-colors">
                <Download className="w-3.5 h-3.5 text-green-500" /> Excel
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm text-right">
            <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
              <tr>
                <th className="px-4 py-3 whitespace-nowrap">التاريخ والوقت</th>
                <th className="px-4 py-3 whitespace-nowrap">المستخدم (مُنفذ الإجراء)</th>
                <th className="px-4 py-3 whitespace-nowrap">الإجراء المُتخذ</th>
                <th className="px-4 py-3 whitespace-nowrap text-left">التفصيل والبيان</th>
                <th className="px-4 py-3 whitespace-nowrap text-center">حالة التدقيق</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {auditLogs.map((log, idx) => (
                <tr key={idx} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 text-muted-foreground text-xs font-medium">{log.time}</td>
                  <td className="px-4 py-3 font-bold">{log.user}</td>
                  <td className="px-4 py-3 font-semibold text-foreground">{log.action}</td>
                  <td className="px-4 py-3 text-left text-muted-foreground text-xs leading-relaxed">{log.details}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-bold bg-muted/50 ${log.statusColor}`}>
                      {log.status === 'تمت المراجعة' && <CheckCircle className="w-3 h-3 ml-1" />}
                      {log.status === 'بانتظار المراجعة' && <Clock className="w-3 h-3 ml-1" />}
                      {log.status === 'مرفوض' && <FileX className="w-3 h-3 ml-1" />}
                      {log.status === 'تنبيه أمني' && <ShieldAlert className="w-3 h-3 ml-1" />}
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
