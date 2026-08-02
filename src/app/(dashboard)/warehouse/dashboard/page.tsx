"use client";

import {
  Package, Warehouse, AlertTriangle, ArrowUpDown,
  ChevronDown, ArrowLeftRight, Printer, Download, Copy, Box,
  ArrowDown, RefreshCw
} from "lucide-react";

// ── Mock Data ──────────────────────────────────────────────────────────────────
const INVENTORY_LOGS = [
  { id: 1, date: "2026-07-08 18:28", wh: "المستودع المركزي", name: "Home 2", ref: "GEN-0004", qty: "-41.0", balance: "399.0", reason: "شحن بضائع لسيارة رحلة TRIP-20260706-0002" },
  { id: 2, date: "2026-07-05 18:27", wh: "المستودع المركزي", name: "Home 2", ref: "GEN-0004", qty: "+400.0", balance: "400.0", reason: "مخزون افتتاحي عند إضافة المنتج" },
  { id: 3, date: "2026-07-04 20:43", wh: "المستودع المركزي", name: "ببسي", ref: "MEAL-0003", qty: "-1.0", balance: "4.0", reason: "خصم وجبة جاهزة للمطبخ" },
  { id: 4, date: "2026-07-04 20:39", wh: "المستودع المركزي", name: "ببسي", ref: "MEAL-0003", qty: "-1.0", balance: "3.0", reason: "خصم وجبة جاهزة للمطبخ" },
  { id: 5, date: "2026-07-04 20:38", wh: "المستودع المركزي", name: "ببسي", ref: "MEAL-0003", qty: "-1.0", balance: "2.0", reason: "خصم وجبة جاهزة للمطبخ" },
];

const LOW_STOCK_ITEMS = [
  { name: "راوتر سامسونج صيانة", ref: "SKU: SN-000-0001", current: "6.0-", min: "10" },
  { name: "StreamBox IPTV Solution", ref: "SKU: SN-000-2500", current: "0.0-", min: "10" },
  { name: "ببسي", ref: "MEAL-0003", current: "4.0-", min: "5" },
];

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function WarehouseDashboardPage() {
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
          المستودع الرئيسي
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
            أهلاً بك، أمين المستودعات يوسف علي - أمين مخزن
          </h2>
          <p className="text-sm font-medium text-white/80">
            أنت تمتلك الصلاحية للتحكم والإشراف على حركات المخازن الداخلية. مراجعة شاملة للبضائع، إجراءات التحريك والنقل في مستودعات المؤسسة، والإطلاع المستمر.
          </p>
        </div>
        <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 text-white flex items-center justify-center shadow-lg shrink-0 z-10">
          <Warehouse size={32} />
        </div>
      </div>

      {/* ── KPIs ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">

        {/* Card 1 — إجمالي أصناف المخزون */}
        <div className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 h-full w-1 bg-violet-500 group-hover:w-2 transition-all duration-300"></div>
          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-violet-500/10 text-violet-500 border border-violet-500/20 shrink-0">
            <Package size={22} />
          </div>
          <div className="text-right flex-1">
            <p className="text-xs font-bold text-muted-foreground">إجمالي أصناف المخزون</p>
            <p className="text-3xl font-black text-foreground mt-0.5">341.0</p>
          </div>
        </div>

        {/* Card 2 — أصناف تحتاج إعادة طلب */}
        <div className="bg-card border border-red-500/30 rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 h-full w-1 bg-red-500 group-hover:w-2 transition-all duration-300"></div>
          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-red-500/10 text-red-500 border border-red-500/20 shrink-0">
            <AlertTriangle size={22} />
          </div>
          <div className="text-right flex-1">
            <p className="text-xs font-bold text-muted-foreground">أصناف تحتاج إعادة طلب</p>
            <p className="text-3xl font-black text-red-500 mt-0.5">3 أصناف</p>
          </div>
        </div>

        {/* Card 3 — حركات اليوم */}
        <div className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 h-full w-1 bg-blue-500 group-hover:w-2 transition-all duration-300"></div>
          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-500/10 text-blue-500 border border-blue-500/20 shrink-0">
            <ArrowUpDown size={22} />
          </div>
          <div className="text-right flex-1">
            <p className="text-xs font-bold text-muted-foreground">حركات اليوم</p>
            <p className="text-3xl font-black text-foreground mt-0.5">0 حركات</p>
          </div>
        </div>

        {/* Card 4 — عدد المستودعات والفروع */}
        <div className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 h-full w-1 bg-emerald-500 group-hover:w-2 transition-all duration-300"></div>
          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shrink-0">
            <Warehouse size={22} />
          </div>
          <div className="text-right flex-1">
            <p className="text-xs font-bold text-muted-foreground">عدد المستودعات والفروع</p>
            <p className="text-3xl font-black text-foreground mt-0.5">8 مستودعات</p>
          </div>
        </div>

      </div>

      {/* ── Inventory Logs Table ── */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        {/* Table Header */}
        <div className="p-4 border-b border-border flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          {/* Export Buttons */}
          <div className="flex flex-wrap gap-2">
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-bg3 transition-colors">
              <Printer size={13} className="text-blue-500" /> طباعة
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-bg3 transition-colors">
              <Download size={13} className="text-red-500" /> PDF
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-bg3 transition-colors">
              <Box size={13} className="text-green-500" /> Excel
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-bg3 transition-colors">
              <Copy size={13} /> نسخ
            </button>
          </div>

          {/* Search + Title */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-muted-foreground">سجلات</span>
              <select className="bg-bg2 border border-border rounded-md px-2 py-1.5 text-xs outline-none w-16 text-center">
                <option>5</option>
                <option>10</option>
              </select>
              <span className="text-xs font-bold text-muted-foreground">عرض</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                className="bg-bg2 border border-border rounded-md px-3 py-1.5 text-xs outline-none focus:border-primary w-40"
                placeholder=""
              />
              <span className="text-xs font-bold text-muted-foreground">البحث السريع:</span>
            </div>
            <h2 className="text-sm font-black text-foreground flex items-center gap-2">
              سجل تحركات المستودع الأخيرة
              <RefreshCw size={15} className="text-primary" />
            </h2>
          </div>
        </div>

        {/* Table Body */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-muted-foreground font-bold border-b border-border/50 text-xs bg-bg2/30">
              <tr>
                <th className="px-5 py-3 text-right">البيان</th>
                <th className="px-5 py-3 text-center">الرصيد بعد الحركة</th>
                <th className="px-5 py-3 text-center">الكمية</th>
                <th className="px-5 py-3 text-center">الصنف</th>
                <th className="px-5 py-3 text-center">المستودع</th>
                <th className="px-5 py-3">
                  <div className="flex items-center gap-1 justify-end">
                    التاريخ والوقت <ArrowDown size={11} />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {INVENTORY_LOGS.map(log => (
                <tr key={log.id} className="hover:bg-bg3/40 transition-colors">
                  <td className="px-5 py-3.5 text-muted-foreground text-xs font-semibold text-right">{log.reason}</td>
                  <td className="px-5 py-3.5 font-black text-foreground text-center">{log.balance}</td>
                  <td className="px-5 py-3.5 text-center">
                    <span className={`font-black ${log.qty.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}`}>
                      {log.qty}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <p className="font-bold text-foreground">{log.name}</p>
                    <p className="text-[10px] text-primary mt-0.5">{log.ref}</p>
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-foreground text-xs text-center">{log.wh}</td>
                  <td className="px-5 py-3.5 whitespace-nowrap text-muted-foreground font-medium text-xs text-right">{log.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-border flex justify-between items-center text-xs font-bold text-muted-foreground">
          <span>عرض من 1 إلى 5 من أصل 10 سجل</span>
          <div className="flex gap-1">
            {["الأول", "السابق"].map(btn => (
              <button key={btn} className="px-3 py-1.5 rounded-md border border-border hover:bg-bg3 opacity-50 cursor-not-allowed">{btn}</button>
            ))}
            <button className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground font-bold">1</button>
            <button className="px-3 py-1.5 rounded-md border border-border hover:bg-bg3">2</button>
            {["التالي", "الأخير"].map(btn => (
              <button key={btn} className="px-3 py-1.5 rounded-md border border-border hover:bg-bg3">{btn}</button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Low Stock Items ── */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-border flex justify-end items-center">
          <h2 className="text-sm font-black text-foreground flex items-center gap-2">
            الأصناف الناقصة وتحرجة بالمخزن
            <AlertTriangle size={17} className="text-amber-500" />
          </h2>
        </div>

        <div className="p-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {LOW_STOCK_ITEMS.map((item, idx) => (
              <div key={idx} className="bg-bg2 border border-border rounded-xl p-4 flex flex-col gap-3">
                {/* Item name & ref */}
                <div className="text-right">
                  <p className="font-black text-foreground text-sm">{item.name}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{item.ref}</p>
                </div>
                {/* Stock info */}
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-border/60">
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-bold text-muted-foreground mb-1">الحد الأدنى</span>
                    <span className="text-sm font-black text-blue-400">{item.min}</span>
                  </div>
                  <div className="h-8 w-px bg-border/60"></div>
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-bold text-muted-foreground mb-1">رصيد:</span>
                    <span className="text-sm font-black text-red-500">{item.current}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
