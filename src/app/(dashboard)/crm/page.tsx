"use client";

import React from "react";
import { 
  Users,
  HeadphonesIcon,
  MessageSquareWarning,
  UserPlus,
  PhoneCall,
  CalendarCheck,
  ClipboardList,
  Target,
  AlertTriangle,
  CheckCircle,
  Briefcase,
  PieChart as PieChartIcon,
  BarChart4,
  Clock,
  Printer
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
  { name: "العملاء والمتابعات", icon: Users, active: true },
  { name: "الشكاوى والتذاكر", icon: MessageSquareWarning },
  { name: "أداء المناديب", icon: Briefcase },
];

const quickActions = [
  { name: "تذكرة شكوى", icon: MessageSquareWarning, bg: "bg-red-hot", text: "text-white" },
  { name: "تسجيل مكالمة", icon: PhoneCall, text: "text-blue-500" },
  { name: "عميل محتمل", icon: UserPlus, text: "text-green-600" },
  { name: "توجيه مهمة", icon: Target, text: "text-purple-500" },
  { name: "جدولة زيارة", icon: CalendarCheck, text: "text-orange-500" },
];

const pieData = [
  { name: "تأخير التسليم", value: 45, color: "#C2102A" }, 
  { name: "جودة المنتجات", value: 25, color: "#F59E0B" },
  { name: "سوء معاملة", value: 15, color: "#3B82F6" },
  { name: "استفسارات عامة", value: 15, color: "#10B981" },
];

const barData = [
  { name: "أحمد المندوب", visits: 45, satisfaction: 85 },
  { name: "محمود سعيد", visits: 30, satisfaction: 60 },
  { name: "خالد حسن", visits: 55, satisfaction: 92 },
  { name: "طارق علي", visits: 20, satisfaction: 45 },
];

const recentInteractions = [
  { time: "10:15 2026-07-14", customer: "شركة الأفق الحديثة", type: "شكوى تسليم", assignedTo: "محمود سعيد", status: "مفتوحة", statusColor: "text-red-500", bg: "bg-red-500/10" },
  { time: "09:30 2026-07-14", customer: "مؤسسة النور الذهبي", type: "مكالمة متابعة", assignedTo: "أحمد المندوب", status: "مكتملة", statusColor: "text-green-500", bg: "bg-green-500/10" },
  { time: "15:45 2026-07-13", customer: "مستشفى السلام", type: "عميل محتمل (Lead)", assignedTo: "خالد حسن", status: "قيد التواصل", statusColor: "text-blue-500", bg: "bg-blue-500/10" },
  { time: "12:10 2026-07-13", customer: "مدارس المستقبل", type: "استبيان رضا", assignedTo: "النظام", status: "غير راضٍ", statusColor: "text-orange-500", bg: "bg-orange-500/10" },
  { time: "11:00 2026-07-13", customer: "فندق البحر الأحمر", type: "شكوى جودة", assignedTo: "أحمد المندوب", status: "مغلقة", statusColor: "text-slate-500", bg: "bg-slate-500/10" },
];

export default function CrmDashboardPage() {
  return (
    <div className="min-h-screen bg-background p-6 font-sans flex flex-col gap-6" dir="rtl">
      
      {/* Header Section */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-foreground">إدارة علاقات العملاء (CRM)</h1>
        <p className="text-sm text-muted-foreground">
          مرحباً بك! هذه اللوحة مخصصة لمتابعة رضا العملاء، الشكاوى المفتوحة، وتقييم الأداء الميداني للمناديب.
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
        {/* CSAT */}
        <div className="bg-card rounded-xl border border-border p-4 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:border-green-500/50 transition-all">
          <div className="absolute top-0 right-0 w-full h-1 bg-green-500"></div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm font-medium text-muted-foreground">مؤشر رضا العملاء (CSAT)</span>
            <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
              <CheckCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-2xl font-bold text-green-600">88.5%</span>
            <span className="text-xs font-medium text-green-600 bg-green-500/10 w-fit px-2 py-0.5 rounded-full">+2.4% عن الشهر الماضي</span>
          </div>
        </div>

        {/* Open Complaints */}
        <div className="bg-card rounded-xl border border-border p-4 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:border-red-hot/50 transition-all">
          <div className="absolute top-0 right-0 w-full h-1 bg-red-hot"></div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm font-medium text-muted-foreground">شكاوى وتذاكر مفتوحة</span>
            <div className="w-10 h-10 rounded-full bg-red-hot/10 flex items-center justify-center text-red-hot">
              <MessageSquareWarning className="w-5 h-5" />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-2xl font-bold text-red-hot">14 تذكرة</span>
            <span className="text-xs font-medium text-red-hot bg-red-hot/10 w-fit px-2 py-0.5 rounded-full">تتطلب تدخلاً عاجلاً</span>
          </div>
        </div>

        {/* Scheduled Calls */}
        <div className="bg-card rounded-xl border border-border p-4 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:border-blue-500/50 transition-all">
          <div className="absolute top-0 right-0 w-full h-1 bg-blue-500"></div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm font-medium text-muted-foreground">مكالمات مجدولة لليوم</span>
            <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
              <HeadphonesIcon className="w-5 h-5" />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-2xl font-bold text-blue-600">28 مكالمة</span>
            <span className="text-xs font-medium text-blue-500">تم إنجاز 12 مكالمة حتى الآن</span>
          </div>
        </div>

        {/* New Leads */}
        <div className="bg-card rounded-xl border border-border p-4 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:border-purple-500/50 transition-all">
          <div className="absolute top-0 right-0 w-full h-1 bg-purple-500"></div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm font-medium text-muted-foreground">عملاء محتملين جدد (Leads)</span>
            <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500">
              <UserPlus className="w-5 h-5" />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-2xl font-bold text-purple-500">45 عميل</span>
            <span className="text-xs font-medium text-purple-600 bg-purple-500/10 w-fit px-2 py-0.5 rounded-full">بانتظار التوزيع على المناديب</span>
          </div>
        </div>
      </div>

      {/* Quick Actions & Shortcuts */}
      <div className="flex flex-col gap-3 mt-2">
        <div className="flex items-center gap-2 text-foreground font-semibold">
          <PhoneCall className="w-5 h-5 text-primary" />
          <h2>إجراءات الـ CRM السريعة</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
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
        {/* Pie Chart: Complaints Breakdown */}
        <div className="bg-card rounded-xl border border-border p-6 flex flex-col gap-4 shadow-sm lg:col-span-1">
          <div className="flex items-center gap-2 font-semibold">
            <PieChartIcon className="w-5 h-5 text-red-hot" />
            <h2>تصنيف الشكاوى والتذاكر</h2>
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
                  formatter={(value) => [`${value}%`, 'النسبة']}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Legend */}
            <div className="w-full grid grid-cols-2 gap-2 mt-4">
              {pieData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5 text-xs">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }}></span>
                  <span className="text-muted-foreground truncate">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bar Chart: Salesmen Performance */}
        <div className="bg-card rounded-xl border border-border p-6 flex flex-col gap-4 shadow-sm lg:col-span-2">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 font-semibold">
              <BarChart4 className="w-5 h-5 text-primary" />
              <h2>أداء المناديب (الزيارات الميدانية ورضا العملاء)</h2>
            </div>
            <div className="flex gap-4 text-xs font-medium">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                <span className="text-muted-foreground">الزيارات</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                <span className="text-muted-foreground">تقييم الرضا (%)</span>
              </div>
            </div>
          </div>
          <div className="flex-1 min-h-[250px] mt-4">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }} barGap={0} barCategoryGap="20%">
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.5} />
                <XAxis dataKey="name" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="left" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} dx={-10} />
                <YAxis yAxisId="right" orientation="right" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} dx={10} domain={[0, 100]} />
                <RechartsTooltip
                  cursor={{ fill: 'var(--muted)', opacity: 0.1 }}
                  contentStyle={{ backgroundColor: 'var(--bg2)', borderColor: 'var(--border)', borderRadius: '8px' }}
                  itemStyle={{ fontWeight: 'bold', color: 'var(--foreground)' }}
                />
                <Bar yAxisId="left" dataKey="visits" name="الزيارات" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar yAxisId="right" dataKey="satisfaction" name="الرضا (%)" fill="#10B981" radius={[4, 4, 0, 0]} />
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
            <h2>سجل المتابعات وتفاعلات العملاء (آخر 24 ساعة)</h2>
          </div>
          <div className="flex gap-4 items-center">
            <div className="flex items-center gap-2">
              <label className="text-sm text-muted-foreground">البحث السريع:</label>
              <input type="text" className="h-9 w-64 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary" placeholder="ابحث باسم العميل أو المندوب..." />
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-border bg-card hover:bg-muted text-foreground transition-colors">
                <Printer className="w-3.5 h-3.5 text-blue-500" /> طباعة التقرير
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm text-right">
            <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
              <tr>
                <th className="px-4 py-3 whitespace-nowrap">التاريخ والوقت</th>
                <th className="px-4 py-3 whitespace-nowrap">العميل / المؤسسة</th>
                <th className="px-4 py-3 whitespace-nowrap">نوع التفاعل (التذكرة)</th>
                <th className="px-4 py-3 whitespace-nowrap">المسؤول (المندوب)</th>
                <th className="px-4 py-3 whitespace-nowrap text-center">حالة المتابعة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentInteractions.map((log, idx) => (
                <tr key={idx} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 text-muted-foreground text-xs font-medium">{log.time}</td>
                  <td className="px-4 py-3 font-bold">{log.customer}</td>
                  <td className="px-4 py-3 font-semibold text-foreground">{log.type}</td>
                  <td className="px-4 py-3 text-muted-foreground text-sm">{log.assignedTo}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-bold ${log.bg} ${log.statusColor}`}>
                      {log.status === 'مفتوحة' && <AlertTriangle className="w-3 h-3 ml-1" />}
                      {log.status === 'غير راضٍ' && <AlertTriangle className="w-3 h-3 ml-1" />}
                      {log.status === 'قيد التواصل' && <Clock className="w-3 h-3 ml-1" />}
                      {log.status === 'مكتملة' && <CheckCircle className="w-3 h-3 ml-1" />}
                      {log.status === 'مغلقة' && <CheckCircle className="w-3 h-3 ml-1" />}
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
