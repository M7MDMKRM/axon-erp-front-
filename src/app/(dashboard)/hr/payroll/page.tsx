"use client";

import { useState } from "react";
import {
  Banknote,
  Plus,
  Copy,
  FileSpreadsheet,
  FileText,
  Printer,
  Eye,
  Trash2,
  ChevronDown,
  ChevronUp,
  Users,
  TrendingDown,
  DollarSign,
  CalendarDays,
  CheckCircle,
  Clock,
  XCircle,
  X,
  AlertTriangle,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type PayrollStatus = "مُعتمدة" | "قيد المراجعة" | "مسودة" | "ملغاة";

interface PayrollRecord {
  id: string;
  month: number;
  year: number;
  totalEmployees: number;
  grossSalaries: number;
  totalDeductions: number;
  netSalaries: number;
  paymentDate: string | null;
  status: PayrollStatus;
  createdAt: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const PAYROLLS: PayrollRecord[] = [
  {
    id: "PAY-2026-06",
    month: 6,
    year: 2026,
    totalEmployees: 24,
    grossSalaries: 187500.0,
    totalDeductions: 23400.0,
    netSalaries: 164100.0,
    paymentDate: "2026-06-28",
    status: "مُعتمدة",
    createdAt: "2026-06-25",
  },
  {
    id: "PAY-2026-05",
    month: 5,
    year: 2026,
    totalEmployees: 23,
    grossSalaries: 181250.0,
    totalDeductions: 22650.0,
    netSalaries: 158600.0,
    paymentDate: "2026-05-29",
    status: "مُعتمدة",
    createdAt: "2026-05-25",
  },
  {
    id: "PAY-2026-04",
    month: 4,
    year: 2026,
    totalEmployees: 23,
    grossSalaries: 181250.0,
    totalDeductions: 21980.0,
    netSalaries: 159270.0,
    paymentDate: "2026-04-27",
    status: "مُعتمدة",
    createdAt: "2026-04-24",
  },
  {
    id: "PAY-2026-03",
    month: 3,
    year: 2026,
    totalEmployees: 22,
    grossSalaries: 173000.0,
    totalDeductions: 21125.0,
    netSalaries: 151875.0,
    paymentDate: "2026-03-28",
    status: "مُعتمدة",
    createdAt: "2026-03-25",
  },
  {
    id: "PAY-2026-07",
    month: 7,
    year: 2026,
    totalEmployees: 24,
    grossSalaries: 187500.0,
    totalDeductions: 0,
    netSalaries: 0,
    paymentDate: null,
    status: "قيد المراجعة",
    createdAt: "2026-06-30",
  },
];

const MONTHS_AR = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

// ─── Status Config ─────────────────────────────────────────────────────────────
const statusConfig: Record<
  PayrollStatus,
  { className: string; dot: string; icon: React.ReactNode }
> = {
  "مُعتمدة": {
    className: "bg-emerald-500/10 border border-emerald-500/20 text-emerald-500",
    dot: "bg-emerald-500",
    icon: <CheckCircle size={11} />,
  },
  "قيد المراجعة": {
    className: "bg-amber-500/10 border border-amber-500/20 text-amber-500",
    dot: "bg-amber-500",
    icon: <Clock size={11} />,
  },
  مسودة: {
    className: "bg-blue-500/10 border border-blue-500/20 text-blue-400",
    dot: "bg-blue-400",
    icon: <AlertTriangle size={11} />,
  },
  ملغاة: {
    className: "bg-red-500/10 border border-red-500/20 text-red-500",
    dot: "bg-red-500",
    icon: <XCircle size={11} />,
  },
};

const fmt = (n: number) =>
  n.toLocaleString("ar-EG", { minimumFractionDigits: 2 });

// ─── New Payroll Modal ────────────────────────────────────────────────────────
function NewPayrollModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-md mx-4 animate-in zoom-in-95 duration-200"
        dir="rtl"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div className="flex items-center gap-2">
            <Banknote size={18} className="text-primary" />
            <h3 className="font-black text-foreground text-base">
              توليد مسيرة لشهر جديد
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-bg3 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">
                الشهر
              </label>
              <select className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none">
                {MONTHS_AR.map((m, i) => (
                  <option key={i} value={i + 1}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">
                السنة
              </label>
              <select className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none">
                <option>2026</option>
                <option>2025</option>
                <option>2024</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-black text-muted-foreground">
              الفرع / الإدارة
            </label>
            <select className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none">
              <option>كل الفروع والإدارات</option>
              <option>الفرع الرئيسي</option>
              <option>إدارة المبيعات</option>
              <option>إدارة تقنية المعلومات</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-black text-muted-foreground">
              تاريخ الصرف المتوقع
            </label>
            <input
              type="date"
              className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-3 flex items-start gap-2">
            <AlertTriangle size={14} className="text-amber-500 mt-0.5 shrink-0" />
            <p className="text-xs font-bold text-amber-500/90">
              سيتم احتساب الرواتب بناءً على بيانات الحضور والغياب والاستقطاعات المسجلة للشهر المحدد.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-5 border-t border-border">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-border text-sm font-bold text-muted-foreground hover:bg-bg3 transition-colors"
          >
            إلغاء
          </button>
          <button className="flex items-center gap-2 bg-primary hover:bg-red-hot text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/20 transition-all">
            <Plus size={15} strokeWidth={3} />
            توليد المسيرة
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function PayrollPage() {
  const [search, setSearch] = useState("");
  const [perPage, setPerPage] = useState("10");
  const [showModal, setShowModal] = useState(false);
  const [sortField, setSortField] = useState<keyof PayrollRecord | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const filtered = PAYROLLS.filter((p) => {
    const q = search.toLowerCase();
    const monthName = MONTHS_AR[p.month - 1].toLowerCase();
    return (
      q === "" ||
      monthName.includes(q) ||
      p.year.toString().includes(q) ||
      p.id.toLowerCase().includes(q)
    );
  });

  // Summary totals
  const approved = PAYROLLS.filter((p) => p.status === "مُعتمدة");
  const totalNetPaid = approved.reduce((s, p) => s + p.netSalaries, 0);
  const totalGross = approved.reduce((s, p) => s + p.grossSalaries, 0);
  const totalDeductions = approved.reduce((s, p) => s + p.totalDeductions, 0);

  return (
    <>
      {showModal && <NewPayrollModal onClose={() => setShowModal(false)} />}

      <div
        className="space-y-5 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500"
        dir="rtl"
      >
        {/* ── Page Header ────────────────────────────────────────────── */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div>
            <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
              <Banknote size={22} className="text-primary" />
              مسيرات الرواتب الشهرية
            </h1>
            <p className="text-sm text-muted-foreground mt-1 font-medium">
              إعداد وتوليد كشوف الرواتب الشهرية وإدارتها وإرسالها لحسابات الكفاءة للمؤسسة
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-primary hover:bg-red-hot text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/20 hover:-translate-y-0.5 transition-all self-start lg:self-auto"
          >
            <Plus size={16} strokeWidth={3} />
            توليد مسيرة لشهر جديد
          </button>
        </div>

        {/* ── Summary Cards ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Total Net Paid */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:border-emerald-500/30 transition-colors group">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <DollarSign size={20} className="text-emerald-500" />
            </div>
            <div>
              <p className="text-xs font-black text-muted-foreground">
                إجمالي صافي الرواتب المصروفة
              </p>
              <p className="text-xl font-black text-emerald-500 leading-none mt-1">
                {fmt(totalNetPaid)}
              </p>
              <p className="text-[10px] text-muted-foreground mt-1">
                ج.م — من المسيرات المعتمدة
              </p>
            </div>
          </div>

          {/* Total Gross */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:border-blue-500/30 transition-colors group">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Users size={20} className="text-blue-400" />
            </div>
            <div>
              <p className="text-xs font-black text-muted-foreground">
                إجمالي الرواتب الأساسية
              </p>
              <p className="text-xl font-black text-blue-400 leading-none mt-1">
                {fmt(totalGross)}
              </p>
              <p className="text-[10px] text-muted-foreground mt-1">
                ج.م — قبل الاستقطاعات
              </p>
            </div>
          </div>

          {/* Total Deductions */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:border-red-500/30 transition-colors group">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <TrendingDown size={20} className="text-red-500" />
            </div>
            <div>
              <p className="text-xs font-black text-muted-foreground">
                إجمالي الاستقطاعات
              </p>
              <p className="text-xl font-black text-red-500 leading-none mt-1">
                {fmt(totalDeductions)}
              </p>
              <p className="text-[10px] text-muted-foreground mt-1">
                ج.م — من المسيرات المعتمدة
              </p>
            </div>
          </div>
        </div>

        {/* ── Table Container ────────────────────────────────────────── */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">
          {/* Toolbar */}
          <div className="px-5 py-4 border-b border-border flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-bg3/10">
            <h2 className="font-black text-sm flex items-center gap-2 text-foreground">
              <CalendarDays size={16} className="text-primary" />
              أرشيف كشوف الرواتب الشهرية
            </h2>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-muted-foreground">
                  البحث السريع:
                </span>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="ابحث بالشهر أو السنة..."
                  className="bg-bg3/50 border border-border rounded-lg px-3 py-1.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary w-52"
                />
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                <span>عرض</span>
                <select
                  value={perPage}
                  onChange={(e) => setPerPage(e.target.value)}
                  className="bg-bg3/50 border border-border rounded-lg px-2 py-1.5 text-xs font-bold text-foreground focus:outline-none"
                >
                  <option value="5">5</option>
                  <option value="10">10</option>
                  <option value="25">25</option>
                </select>
                <span>سجلات</span>
              </div>
            </div>
          </div>

          {/* Export Buttons */}
          <div className="px-5 py-3 border-b border-border flex items-center gap-2 bg-bg3/5">
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card hover:bg-bg3 text-xs font-bold text-muted-foreground transition-colors">
              <Copy size={13} /> نسخ
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card hover:bg-bg3 text-xs font-bold text-emerald-600 transition-colors">
              <FileSpreadsheet size={13} /> Excel
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card hover:bg-bg3 text-xs font-bold text-red-500 transition-colors">
              <FileText size={13} /> PDF
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card hover:bg-bg3 text-xs font-bold text-blue-500 transition-colors">
              <Printer size={13} /> طباعة
            </button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto min-h-[300px]">
            <table className="w-full text-right text-sm">
              <thead className="bg-bg3/40 border-b border-border">
                <tr>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground">
                    الشهر / السنة
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground">
                    <button
                      className="flex items-center gap-1 hover:text-foreground transition-colors"
                      onClick={() => {
                        setSortField("totalEmployees");
                        setSortDir((d) => (d === "asc" ? "desc" : "asc"));
                      }}
                    >
                      إجمالي الموظفين
                      <ChevronDown size={13} />
                    </button>
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground">
                    إجمالي الاستقطاعات
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground">
                    صافي الأجور والمزايا
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground">
                    تاريخ الصرف والمزايا
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground text-center">
                    الحالة العامة
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground w-32 text-center">
                    عرض الكشف
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-16 text-center">
                      <div className="flex flex-col items-center gap-3 text-muted-foreground">
                        <Banknote size={36} className="opacity-20" />
                        <p className="text-sm font-bold">
                          لا توجد بيانات متاحة في هذا الجدول
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filtered.map((p) => {
                    const sc = statusConfig[p.status];
                    return (
                      <tr
                        key={p.id}
                        className="hover:bg-bg3/20 transition-colors group"
                      >
                        {/* Month / Year */}
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex flex-col items-center justify-center shrink-0">
                              <span className="text-[9px] font-black text-primary/70 leading-none">
                                {p.year}
                              </span>
                              <span className="text-xs font-black text-primary leading-none mt-0.5">
                                {MONTHS_AR[p.month - 1]}
                              </span>
                            </div>
                            <div>
                              <p className="font-black text-foreground text-xs">
                                {MONTHS_AR[p.month - 1]} {p.year}
                              </p>
                              <p className="text-[10px] font-mono font-bold text-muted-foreground mt-0.5">
                                {p.id}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Total Employees */}
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                              <Users size={13} className="text-blue-400" />
                            </div>
                            <span className="font-black text-foreground text-sm">
                              {p.totalEmployees}
                            </span>
                            <span className="text-[10px] text-muted-foreground font-bold">
                              موظف
                            </span>
                          </div>
                        </td>

                        {/* Total Deductions */}
                        <td className="px-5 py-3.5">
                          <span className="font-black text-red-500 text-sm">
                            {p.totalDeductions > 0
                              ? `- ${fmt(p.totalDeductions)}`
                              : "—"}
                          </span>
                          {p.totalDeductions > 0 && (
                            <span className="text-[10px] text-muted-foreground mr-1 font-bold">
                              ج.م
                            </span>
                          )}
                        </td>

                        {/* Net Salaries */}
                        <td className="px-5 py-3.5">
                          <span className="font-black text-emerald-500 text-sm">
                            {p.netSalaries > 0 ? fmt(p.netSalaries) : "—"}
                          </span>
                          {p.netSalaries > 0 && (
                            <span className="text-[10px] text-muted-foreground mr-1 font-bold">
                              ج.م
                            </span>
                          )}
                        </td>

                        {/* Payment Date */}
                        <td
                          className="px-5 py-3.5 text-xs font-semibold text-muted-foreground whitespace-nowrap"
                          dir="ltr"
                        >
                          {p.paymentDate ? (
                            <div className="flex items-center gap-1.5">
                              <CalendarDays size={12} className="text-muted-foreground" />
                              {p.paymentDate}
                            </div>
                          ) : (
                            <span className="text-amber-500/70 font-bold text-[10px]">
                              لم يُحدد بعد
                            </span>
                          )}
                        </td>

                        {/* Status */}
                        <td className="px-5 py-3.5 text-center">
                          <span
                            className={`inline-flex items-center justify-center gap-1 rounded-full px-3 py-1 text-[10px] font-black ${sc.className}`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${sc.dot} inline-block`}
                            />
                            {p.status}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="px-5 py-3.5">
                          <div className="flex items-center justify-center gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                            <button
                              className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-500 hover:bg-blue-500 hover:text-white flex items-center justify-center transition-colors border border-blue-500/20"
                              title="عرض الكشف التفصيلي"
                            >
                              <Eye size={13} />
                            </button>
                            <button
                              className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white flex items-center justify-center transition-colors border border-emerald-500/20"
                              title="طباعة الكشف"
                            >
                              <Printer size={13} />
                            </button>
                            {p.status !== "مُعتمدة" && (
                              <button
                                className="w-7 h-7 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors border border-red-500/20"
                                title="حذف المسيرة"
                              >
                                <Trash2 size={13} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Footer / Pagination */}
          <div className="p-4 border-t border-border flex items-center justify-between text-xs font-bold text-muted-foreground bg-bg3/10">
            <span>
              عرض من 1 إلى {filtered.length} من أصل {PAYROLLS.length} سجل
            </span>
            <div className="flex items-center gap-1">
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">
                الأول
              </button>
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">
                السابق
              </button>
              <button className="px-3 py-1.5 rounded-lg bg-primary text-white shadow-sm font-black">
                1
              </button>
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">
                التالي
              </button>
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">
                الأخير
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
