"use client";

import { useState } from "react";
import { 
  LayoutDashboard, Receipt, ShoppingBag, ReceiptText, ArrowRightLeft, 
  Calculator, Activity, Users, Truck, TrendingUp, AlertTriangle, 
  Wrench, Briefcase, UserCircle, Rocket, Printer, Download, Calendar,
  ArrowUpRight, ArrowDownRight, PrinterIcon, Package
} from "lucide-react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend
} from "recharts";

const REPORT_TABS = [
  { id: 'summary', label: 'الملخص والتحليلات العامة', icon: LayoutDashboard },
  { id: 'sales-invoices', label: 'سجل فواتير المبيعات', icon: Receipt },
  { id: 'purchases-invoices', label: 'سجل فواتير المشتريات', icon: ShoppingBag },
  { id: 'general-expenses', label: 'سجل المصروفات العامة', icon: ReceiptText },
  { id: 'inventory-movements', label: 'سجل الحركات المخزنية', icon: ArrowRightLeft },
  { id: 'inventory-valuation', label: 'جرد وتقييم المخزون', icon: Calculator },
  { id: 'pl', label: 'الأرباح والخسائر (P&L)', icon: Activity },
  { id: 'customer-balances', label: 'أرصدة العملاء', icon: Users },
  { id: 'supplier-balances', label: 'أرصدة الموردين', icon: Truck },
  { id: 'top-products', label: 'المنتجات الأكثر طلباً', icon: TrendingUp },
  { id: 'shortages', label: 'تنبيهات نواقص المخزن', icon: AlertTriangle },
  { id: 'maintenance', label: 'الصيانة والخدمات الفنية', icon: Wrench },
  { id: 'capital', label: 'الشركاء وحركة رأس المال', icon: Briefcase },
  { id: 'hr', label: 'الموارد البشرية والرواتب', icon: UserCircle },
  { id: 'digital', label: 'التحول الرقمي والمبادرات', icon: Rocket },
];

const FINANCIAL_DATA = [
  { name: 'المبيعات (+)', value: 423109.70, fill: '#C2102A' },
  { name: 'المشتريات (-)', value: 400000.00, fill: '#3b82f6' },
  { name: 'المصروفات (-)', value: 14157.00, fill: '#ef4444' },
  { name: 'صافي الربح', value: 164862.70, fill: '#C2102A' },
];

const PIE_DATA = [
  { name: 'راوتر تي بي لينك Archer AX23 WIFI 6', value: 40, fill: '#C2102A' }, 
  { name: 'منظم كهرباء ومخزن طاقة APC 1200VA', value: 25, fill: '#f59e0b' }, 
  { name: 'سويتش سيسكو 24 منفذ جيجابت', value: 20, fill: '#a855f7' }, 
  { name: 'كاميرا داهوا أنالوج بدقة 2 ميجابكسل', value: 15, fill: '#ef4444' }, 
];

const POS_SALES = [
  { cashier: 'المدير العام', operations: 184, total: '423,109.70 ج.م' }
];

const SHORTAGES: any[] = []; // Empty for safe warehouse message

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState('summary');

  return (
    <div className="flex flex-col lg:flex-row gap-6 max-w-[1600px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Inner Sidebar for Report Types */}
      <div className="w-full lg:w-72 shrink-0">
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden sticky top-24">
          <div className="p-4 border-b border-border bg-bg3/20">
            <h3 className="font-bold text-foreground text-sm text-center">أنواع وأبواب التقارير</h3>
          </div>
          <div className="p-2 space-y-1 h-[calc(100vh-14rem)] overflow-y-auto custom-scrollbar">
            {REPORT_TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-bold ${
                  activeTab === tab.id
                    ? 'bg-primary text-white shadow-md'
                    : 'text-muted-foreground hover:bg-bg3 hover:text-foreground'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 space-y-6 overflow-hidden">
        
        {/* Header */}
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm text-center">
          <h1 className="text-2xl font-black text-foreground mb-2">لوحة التقارير والتحليلات الشاملة</h1>
          <p className="text-sm text-muted-foreground font-semibold">
            متابعة وتدقيق الأداء المالي، الأرباح والخسائر، سجلات الفواتير، الحركات المخزنية، وأرصدة الحسابات الجارية.
          </p>
        </div>

        {activeTab === 'summary' && (
          <div className="space-y-6">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <ArrowUpRight size={24} strokeWidth={2.5} />
                </div>
                <div className="text-left flex-1 pl-4">
                  <p className="text-xs font-bold text-muted-foreground mb-1">إجمالي المبيعات (صافي)</p>
                  <p className="text-xl font-black text-foreground">423,109.70 <span className="text-xs">ج.م</span></p>
                  <p className="text-[10px] text-muted-foreground mt-1">184 عملية بيع مؤكدة</p>
                </div>
              </div>

              <div className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                  <ReceiptText size={24} strokeWidth={2.5} />
                </div>
                <div className="text-left flex-1 pl-4">
                  <p className="text-xs font-bold text-muted-foreground mb-1">تكلفة المبيعات (COGS)</p>
                  <p className="text-xl font-black text-foreground">244,090.00 <span className="text-xs">ج.م</span></p>
                  <p className="text-[10px] text-muted-foreground mt-1">تكلفة شراء السلع المباعة</p>
                </div>
              </div>

              <div className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center shrink-0">
                  <ArrowDownRight size={24} strokeWidth={2.5} />
                </div>
                <div className="text-left flex-1 pl-4">
                  <p className="text-xs font-bold text-muted-foreground mb-1">إجمالي المصروفات التشغيلية</p>
                  <p className="text-xl font-black text-foreground">14,157.00 <span className="text-xs">ج.م</span></p>
                  <p className="text-[10px] text-muted-foreground mt-1">المصروفات العامة والتشغيل</p>
                </div>
              </div>

              <div className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                  <Activity size={24} strokeWidth={2.5} />
                </div>
                <div className="text-left flex-1 pl-4">
                  <p className="text-xs font-bold text-primary mb-1">صافي الأرباح (P&L)</p>
                  <p className="text-xl font-black text-primary">164,862.70 <span className="text-xs">ج.م</span></p>
                  <p className="text-[10px] text-primary/70 mt-1">بعد خصم التكاليف والمصروفات</p>
                </div>
              </div>

            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Financial Performance Chart */}
              <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-6 text-muted-foreground">
                  <TrendingUp size={18} />
                  <h3 className="font-bold text-sm">الأداء المالي</h3>
                </div>
                <div className="h-64 w-full" dir="ltr">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={FINANCIAL_DATA} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" opacity={0.5} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6b7280' }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6b7280' }} dx={-10} />
                      <RechartsTooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '12px', border: '1px solid #e5e7eb', fontSize: '12px', fontWeight: 'bold'}} />
                      <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={60}>
                        {FINANCIAL_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Top Products Chart */}
              <div className="bg-card border border-border rounded-2xl p-5 shadow-sm relative">
                <div className="absolute top-5 left-5">
                  <button className="flex items-center gap-2 px-3 py-1.5 bg-bg1 border border-border rounded-lg text-xs font-bold hover:bg-bg3 transition-colors">
                    <PrinterIcon size={14} /> طباعة التقرير
                  </button>
                </div>
                <div className="flex items-center gap-2 mb-6 text-muted-foreground">
                  <Package size={18} />
                  <h3 className="font-bold text-sm">المنتجات الأعلى مبيعاً</h3>
                </div>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={PIE_DATA}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {PIE_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <RechartsTooltip contentStyle={{borderRadius: '12px', border: '1px solid #e5e7eb', fontSize: '12px', fontWeight: 'bold', direction: 'rtl'}} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-y-3 gap-x-2 text-[9px] font-bold text-muted-foreground">
                  {PIE_DATA.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: item.fill }}></span>
                      <span className="truncate" title={item.name}>{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tables Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* POS Sales Table */}
              <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">
                <div className="p-4 border-b border-border flex items-center gap-2 text-muted-foreground">
                  <Calculator size={18} />
                  <h3 className="font-bold text-sm">مبيعات الكاشير (POS)</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-center">
                    <thead className="bg-bg3/50 text-muted-foreground font-bold text-[11px] uppercase tracking-wider">
                      <tr>
                        <th className="px-4 py-3 border-b border-border">إجمالي المبيعات</th>
                        <th className="px-4 py-3 border-b border-border">العمليات</th>
                        <th className="px-4 py-3 border-b border-border">الكاشير</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {POS_SALES.map((sale, idx) => (
                        <tr key={idx} className="hover:bg-bg3/30 transition-colors">
                          <td className="px-4 py-4 font-black text-primary">{sale.total}</td>
                          <td className="px-4 py-4 font-bold">{sale.operations}</td>
                          <td className="px-4 py-4 font-bold text-foreground">{sale.cashier}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Shortages Table */}
              <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">
                <div className="p-4 border-b border-border flex items-center gap-2 text-amber-500">
                  <AlertTriangle size={18} />
                  <h3 className="font-bold text-sm">نواقص وحد الطلب</h3>
                </div>
                <div className="overflow-x-auto flex-1 flex flex-col">
                  <table className="w-full text-sm text-center">
                    <thead className="bg-bg3/50 text-muted-foreground font-bold text-[11px] uppercase tracking-wider">
                      <tr>
                        <th className="px-4 py-3 border-b border-border">حد الطلب</th>
                        <th className="px-4 py-3 border-b border-border">الرصيد</th>
                        <th className="px-4 py-3 border-b border-border">الصنف</th>
                      </tr>
                    </thead>
                    {SHORTAGES.length > 0 && (
                      <tbody className="divide-y divide-border">
                        {SHORTAGES.map((item, idx) => (
                          <tr key={idx}>
                            <td className="px-4 py-4 font-bold">{item.limit}</td>
                            <td className="px-4 py-4 font-bold">{item.stock}</td>
                            <td className="px-4 py-4 font-bold text-foreground">{item.name}</td>
                          </tr>
                        ))}
                      </tbody>
                    )}
                  </table>
                  
                  {SHORTAGES.length === 0 && (
                    <div className="flex-1 flex items-center justify-center p-8">
                      <p className="text-primary font-bold text-sm">المخازن آمنة بالكامل.</p>
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* Fallback for other tabs */}
        {activeTab !== 'summary' && (
          <div className="bg-card border border-border rounded-2xl p-16 shadow-sm flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-bg3 rounded-2xl flex items-center justify-center text-muted-foreground mb-4">
              <Activity size={32} />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">جاري العمل على هذا التقرير</h2>
            <p className="text-sm text-muted-foreground">هذه الصفحة ستكون متاحة قريباً ضمن التحديثات القادمة.</p>
          </div>
        )}

      </div>
    </div>
  );
}
