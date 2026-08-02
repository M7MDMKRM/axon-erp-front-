"use client";

import { useState } from "react";
import {
  Plus, Search, Printer, FileText, FileSpreadsheet, Copy,
  ChevronLeft, ChevronRight, ArrowLeftRight, CalendarDays,
  Wrench, Eye, Edit, Trash2,
  Clock, CheckCircle2, AlertTriangle, XCircle, Banknote, PackageCheck,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type TicketStatus = "في انتظار الموافقة" | "تحت الصيانة" | "جاهز للتسليم" | "في انتظار الدفع" | "مكتمل وتسليم";
type PaymentStatus = "مدفوع" | "غير مدفوع" | "جزئي";

interface Ticket {
  id: string;
  customer: string;
  device: string;
  technician: string;
  receivedAt: string;
  status: TicketStatus;
  payment: PaymentStatus;
  totalCost: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const TICKETS: Ticket[] = [
  { id: "MNT-20260630-0012", customer: "شركة النيل للتجارة",         device: "طابعة HP LaserJet Pro",       technician: "أحمد سالم",    receivedAt: "2026-06-30", status: "تحت الصيانة",       payment: "غير مدفوع", totalCost: 450  },
  { id: "MNT-20260629-0011", customer: "محمد عبد العزيز",             device: "لابتوب Dell Inspiron 15",    technician: "كريم وليد",    receivedAt: "2026-06-29", status: "جاهز للتسليم",     payment: "مدفوع",     totalCost: 800  },
  { id: "MNT-20260628-0010", customer: "مؤسسة الفجر للمقاولات",       device: "جهاز UPS APC 2000VA",        technician: "محمود حسن",    receivedAt: "2026-06-28", status: "في انتظار الدفع",  payment: "غير مدفوع", totalCost: 1200 },
  { id: "MNT-20260627-0009", customer: "شركة البيان للاستيراد",        device: "سويتش سيسكو 24 منفذ",        technician: "أحمد سالم",    receivedAt: "2026-06-27", status: "مكتمل وتسليم",     payment: "مدفوع",     totalCost: 350  },
  { id: "MNT-20260626-0008", customer: "مكتب الأندلس للاستشارات",     device: "طابعة Canon LBP6030",        technician: "كريم وليد",    receivedAt: "2026-06-26", status: "في انتظار الموافقة",payment: "غير مدفوع", totalCost: 200  },
  { id: "MNT-20260625-0007", customer: "عبد الرحمن محمد السيد",        device: "شاشة Samsung 27 بوصة",       technician: "محمود حسن",    receivedAt: "2026-06-25", status: "تحت الصيانة",       payment: "جزئي",      totalCost: 600  },
  { id: "MNT-20260624-0006", customer: "شركة الخليج للأغذية",         device: "جهاز تبريد صناعي",           technician: "أحمد سالم",    receivedAt: "2026-06-24", status: "مكتمل وتسليم",     payment: "مدفوع",     totalCost: 2500 },
  { id: "MNT-20260622-0005", customer: "مجموعة الأندلس التجارية",      device: "راوتر Cisco ISR 4321",       technician: "كريم وليد",    receivedAt: "2026-06-22", status: "جاهز للتسليم",     payment: "جزئي",      totalCost: 950  },
];

// ─── Config ───────────────────────────────────────────────────────────────────
const STATUS_TABS = ["الكل", "في انتظار الموافقة", "تحت الصيانة", "جاهز للتسليم", "في انتظار الدفع", "مكتمل وتسليم"] as const;

const STATUS_CONFIG: Record<TicketStatus, { style: string; icon: React.ReactNode }> = {
  "في انتظار الموافقة": { style: "bg-amber-500/10 text-amber-500 border-amber-500/25",   icon: <Clock size={10} />        },
  "تحت الصيانة":        { style: "bg-blue-500/10 text-blue-500 border-blue-500/25",       icon: <Wrench size={10} />       },
  "جاهز للتسليم":       { style: "bg-emerald-500/10 text-emerald-500 border-emerald-500/25", icon: <PackageCheck size={10} /> },
  "في انتظار الدفع":    { style: "bg-purple-500/10 text-purple-500 border-purple-500/25", icon: <Banknote size={10} />     },
  "مكتمل وتسليم":       { style: "bg-gray-500/10 text-gray-400 border-gray-500/20",        icon: <CheckCircle2 size={10} /> },
};

const PAYMENT_CONFIG: Record<PaymentStatus, string> = {
  "مدفوع":     "bg-emerald-500/10 text-emerald-500 border-emerald-500/25",
  "غير مدفوع": "bg-red-500/10 text-red-500 border-red-500/25",
  "جزئي":      "bg-amber-500/10 text-amber-500 border-amber-500/25",
};

const fmt = (n: number) => n.toLocaleString("ar-EG", { minimumFractionDigits: 2 }) + " ج.م";

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function MaintenanceTicketsPage() {
  const [activeTab, setActiveTab] = useState<typeof STATUS_TABS[number]>("الكل");
  const [search, setSearch]       = useState("");
  const [dateFrom, setDateFrom]   = useState("");
  const [dateTo, setDateTo]       = useState("");
  const [perPage, setPerPage]     = useState("10");

  /* ── Filter ── */
  const filtered = TICKETS.filter(t => {
    const matchTab    = activeTab === "الكل" || t.status === activeTab;
    const q           = search.toLowerCase();
    const matchSearch = q === "" || t.id.toLowerCase().includes(q) || t.customer.includes(search) || t.device.includes(search) || t.technician.includes(search);
    return matchTab && matchSearch;
  });

  return (
    <div
      className="space-y-5 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500"
      dir="rtl"
    >
      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <Wrench size={22} className="text-primary" />
            أعمال وتذاكر الصيانة والخدمات
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            عرض وإدارة أوامر الأجهزة والخدمات وتتبع التذاكر والتكاليف والمسؤولين عن الصيانة
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Date filter bar */}
          <div className="flex items-center bg-bg3 border border-border rounded-xl p-1.5 px-4 text-sm font-semibold shadow-inner gap-2">
            <CalendarDays size={15} className="text-muted-foreground" />
            <span className="text-muted-foreground">الفترة:</span>
            <span className="text-primary cursor-pointer hover:underline font-bold">تصفية سريعة</span>
            <span className="text-border">|</span>
            <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)}
              className="bg-transparent text-xs font-bold text-foreground focus:outline-none w-28" />
            <ArrowLeftRight size={13} className="text-muted-foreground" />
            <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)}
              className="bg-transparent text-xs font-bold text-foreground focus:outline-none w-28" />
          </div>

          {/* Add button */}
          <button className="flex items-center gap-2 bg-primary hover:bg-red-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
            <Plus size={16} strokeWidth={3} />
            فتح تذكرة صيانة جديدة
          </button>
        </div>
      </div>

      {/* ── Status Filter Tabs ──────────────────────────────────── */}
      <div className="flex flex-wrap gap-2">
        {STATUS_TABS.map(tab => {
          const count = tab === "الكل"
            ? TICKETS.length
            : TICKETS.filter(t => t.status === tab).length;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-all duration-200 ${
                activeTab === tab
                  ? "bg-primary text-white border-primary shadow-md shadow-primary/25"
                  : "bg-card text-muted-foreground border-border hover:text-foreground hover:bg-bg3"
              }`}
            >
              {tab}
              <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-full ${
                activeTab === tab ? "bg-white/20" : "bg-bg3"
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Table Card ──────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">

        {/* Toolbar */}
        <div className="px-5 py-3 border-b border-border flex justify-between items-center bg-bg3/20 flex-wrap gap-3">
          <div className="flex gap-2 flex-wrap">
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-bold text-muted-foreground hover:bg-bg3 transition-colors">
              <Printer size={13} /> طباعة
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/30 text-xs font-bold text-red-500 hover:bg-red-500/10 transition-colors">
              <FileText size={13} /> PDF
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-500/30 text-xs font-bold text-emerald-500 hover:bg-emerald-500/10 transition-colors">
              <FileSpreadsheet size={13} /> Excel
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-bold text-muted-foreground hover:bg-bg3 transition-colors">
              <Copy size={13} /> سحب
            </button>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative">
              <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="البحث السريع..."
                className="bg-bg3/50 border border-border rounded-xl py-2 pl-4 pr-9 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-right w-44 transition-shadow"
              />
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
              <span>عرض</span>
              <select
                value={perPage}
                onChange={e => setPerPage(e.target.value)}
                className="bg-bg3/50 border border-border rounded-lg px-2 py-1.5 text-xs font-bold text-foreground focus:outline-none"
              >
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
              </select>
              <span>سجلات</span>
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-sm text-right">
            <thead className="bg-bg3/50 border-b border-border">
              <tr>
                {[
                  "الرقم المرجعي",
                  "العميل",
                  "اسم الجهاز",
                  "الفني المسؤول",
                  "تاريخ الاستلام",
                  "الحالة",
                  "الدفع",
                  "التكلفة الإجمالية",
                  "العمليات",
                ].map(h => (
                  <th key={h} className="px-5 py-3.5 text-[11px] font-black text-muted-foreground uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-14 text-center">
                    <div className="flex flex-col items-center gap-3 text-muted-foreground">
                      <Wrench size={38} className="opacity-20" />
                      <p className="text-sm font-semibold">لا توجد بيانات متاحة في هذا الجدول</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map(t => {
                  const sCfg = STATUS_CONFIG[t.status];
                  return (
                    <tr key={t.id} className="hover:bg-bg3/30 transition-colors group">

                      {/* Ref ID */}
                      <td className="px-5 py-4 font-mono text-xs font-black text-primary whitespace-nowrap">
                        {t.id}
                      </td>

                      {/* Customer */}
                      <td className="px-5 py-4 font-bold text-foreground max-w-[160px] truncate">
                        {t.customer}
                      </td>

                      {/* Device */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                            <Wrench size={14} className="text-primary" />
                          </div>
                          <span className="text-sm font-semibold text-foreground whitespace-nowrap max-w-[150px] truncate">
                            {t.device}
                          </span>
                        </div>
                      </td>

                      {/* Technician */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center text-xs font-black shrink-0">
                            {t.technician.charAt(0)}
                          </div>
                          <span className="text-xs font-bold text-foreground whitespace-nowrap">
                            {t.technician}
                          </span>
                        </div>
                      </td>

                      {/* Date */}
                      <td className="px-5 py-4 text-xs font-semibold text-muted-foreground whitespace-nowrap" dir="ltr">
                        {t.receivedAt}
                      </td>

                      {/* Status */}
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full border ${sCfg.style}`}>
                          {sCfg.icon}
                          {t.status}
                        </span>
                      </td>

                      {/* Payment */}
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full border ${PAYMENT_CONFIG[t.payment]}`}>
                          <Banknote size={10} />
                          {t.payment}
                        </span>
                      </td>

                      {/* Total Cost */}
                      <td className="px-5 py-4 font-black text-foreground whitespace-nowrap">
                        {fmt(t.totalCost)}
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5 opacity-70 group-hover:opacity-100 transition-opacity">
                          <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-blue-500/10 hover:text-blue-500 flex items-center justify-center transition-colors text-muted-foreground" title="عرض">
                            <Eye size={13} />
                          </button>
                          <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-amber-500/10 hover:text-amber-500 flex items-center justify-center transition-colors text-muted-foreground" title="تعديل">
                            <Edit size={13} />
                          </button>
                          <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-colors text-muted-foreground" title="حذف">
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-border flex items-center justify-between text-xs font-bold text-muted-foreground bg-bg3/10">
          <span>
            عرض من {filtered.length > 0 ? 1 : 0} إلى {filtered.length} من أصل {TICKETS.length} سجل
          </span>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors">الأول</button>
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors"><ChevronRight size={13} /></button>
            <button className="px-3 py-1.5 rounded-lg bg-primary text-white shadow-sm shadow-primary/30 font-black">1</button>
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors"><ChevronLeft size={13} /></button>
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors">الأخير</button>
          </div>
        </div>
      </div>
    </div>
  );
}
