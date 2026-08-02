"use client";

import { useState } from "react";
import {
  CalendarDays,
  CalendarPlus,
  Search,
  Printer,
  FileText,
  FileSpreadsheet,
  Copy,
  Trash2,
  Edit,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  Filter,
  ChevronDown,
  X,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type LeaveStatus = "pending" | "approved" | "rejected";
type LeaveType =
  | "سنوية"
  | "مرضية"
  | "طارئة"
  | "أمومة"
  | "أبوة"
  | "بدون راتب";

interface LeaveRequest {
  id: string;
  employeeName: string;
  employeeCode: string;
  department: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  requestedAt: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const LEAVE_REQUESTS: LeaveRequest[] = [
  {
    id: "1",
    employeeName: "أحمد محمد علي",
    employeeCode: "EMP-55601",
    department: "تقنية المعلومات",
    leaveType: "سنوية",
    startDate: "2026-07-05",
    endDate: "2026-07-10",
    days: 6,
    reason: "إجازة سنوية مستحقة - رحلة عائلية",
    status: "pending",
    requestedAt: "2026-06-28",
  },
  {
    id: "2",
    employeeName: "سارة خالد إبراهيم",
    employeeCode: "EMP-55612",
    department: "الموارد البشرية",
    leaveType: "مرضية",
    startDate: "2026-07-01",
    endDate: "2026-07-03",
    days: 3,
    reason: "مراجعة طبية وعلاج",
    status: "approved",
    requestedAt: "2026-06-30",
  },
  {
    id: "3",
    employeeName: "محمد عبدالله حسن",
    employeeCode: "EMP-55618",
    department: "المبيعات",
    leaveType: "طارئة",
    startDate: "2026-07-02",
    endDate: "2026-07-02",
    days: 1,
    reason: "ظروف عائلية طارئة",
    status: "approved",
    requestedAt: "2026-07-01",
  },
  {
    id: "4",
    employeeName: "فاطمة أحمد سعيد",
    employeeCode: "EMP-55621",
    department: "المحاسبة",
    leaveType: "أمومة",
    startDate: "2026-08-01",
    endDate: "2026-10-31",
    days: 90,
    reason: "إجازة أمومة",
    status: "pending",
    requestedAt: "2026-06-25",
  },
  {
    id: "5",
    employeeName: "خالد يوسف مصطفى",
    employeeCode: "EMP-55609",
    department: "المستودعات",
    leaveType: "بدون راتب",
    startDate: "2026-07-15",
    endDate: "2026-07-25",
    days: 11,
    reason: "سفر خارج البلاد",
    status: "rejected",
    requestedAt: "2026-06-22",
  },
];

// ─── Status Config ─────────────────────────────────────────────────────────────
const statusConfig = {
  pending: {
    label: "قيد الانتظار",
    icon: <Clock size={11} />,
    className:
      "bg-amber-500/10 border border-amber-500/20 text-amber-500",
    dot: "bg-amber-500",
  },
  approved: {
    label: "مقبول",
    icon: <CheckCircle size={11} />,
    className:
      "bg-emerald-500/10 border border-emerald-500/20 text-emerald-500",
    dot: "bg-emerald-500",
  },
  rejected: {
    label: "مرفوض",
    icon: <XCircle size={11} />,
    className: "bg-red-500/10 border border-red-500/20 text-red-500",
    dot: "bg-red-500",
  },
};

const leaveTypeColors: Record<LeaveType, string> = {
  سنوية: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  مرضية: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  طارئة: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  أمومة: "bg-pink-500/10 text-pink-400 border-pink-500/20",
  أبوة: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  "بدون راتب": "bg-gray-500/10 text-gray-400 border-gray-500/20",
};

// ─── New Leave Request Modal ───────────────────────────────────────────────────
function NewLeaveModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-lg mx-4 animate-in zoom-in-95 duration-200"
        dir="rtl"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div className="flex items-center gap-2">
            <CalendarPlus size={18} className="text-primary" />
            <h3 className="font-black text-foreground text-base">
              تقديم طلب إجازة جديد
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-bg3 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5 col-span-2">
              <label className="text-xs font-black text-muted-foreground">
                الموظف
              </label>
              <select className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none">
                <option>أحمد محمد علي</option>
                <option>سارة خالد إبراهيم</option>
                <option>محمد عبدالله حسن</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">
                نوع الإجازة
              </label>
              <select className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none">
                <option>سنوية</option>
                <option>مرضية</option>
                <option>طارئة</option>
                <option>أمومة</option>
                <option>أبوة</option>
                <option>بدون راتب</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">
                عدد الأيام
              </label>
              <input
                type="number"
                placeholder="0"
                readOnly
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">
                تاريخ البداية
              </label>
              <input
                type="date"
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">
                تاريخ النهاية
              </label>
              <input
                type="date"
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="space-y-1.5 col-span-2">
              <label className="text-xs font-black text-muted-foreground">
                السبب / الملاحظات
              </label>
              <textarea
                rows={3}
                placeholder="اكتب سبب طلب الإجازة..."
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none"
              />
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-3 p-5 border-t border-border">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-border text-sm font-bold text-muted-foreground hover:bg-bg3 transition-colors"
          >
            إلغاء
          </button>
          <button className="flex items-center gap-2 bg-primary hover:bg-red-hot text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/20 transition-all">
            <CalendarPlus size={15} />
            تقديم الطلب
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function LeavesPage() {
  const [search, setSearch] = useState("");
  const [perPage, setPerPage] = useState("10");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);

  const filtered = LEAVE_REQUESTS.filter((req) => {
    const q = search.toLowerCase();
    const matchSearch =
      q === "" ||
      req.employeeName.toLowerCase().includes(q) ||
      req.employeeCode.toLowerCase().includes(q) ||
      req.department.toLowerCase().includes(q);
    const matchStatus =
      statusFilter === "all" || req.status === statusFilter;
    const matchType = typeFilter === "all" || req.leaveType === typeFilter;
    return matchSearch && matchStatus && matchType;
  });

  // Summary counts
  const totalPending = LEAVE_REQUESTS.filter(
    (r) => r.status === "pending"
  ).length;
  const totalApproved = LEAVE_REQUESTS.filter(
    (r) => r.status === "approved"
  ).length;
  const totalRejected = LEAVE_REQUESTS.filter(
    (r) => r.status === "rejected"
  ).length;

  return (
    <>
      {showModal && <NewLeaveModal onClose={() => setShowModal(false)} />}

      <div
        className="space-y-5 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500"
        dir="rtl"
      >
        {/* ── Page Header ─────────────────────────────────────────────── */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div>
            <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
              <CalendarDays size={22} className="text-primary" />
              إدارة طلبات الإجازات
            </h1>
            <p className="text-sm text-muted-foreground mt-1 font-medium">
              مراجعة ومتابعة طلبات الإجازات المقدمة من الموظفين والتحقق من
              توفر الرصيد السنوي
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-primary hover:bg-red-hot text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/20 hover:-translate-y-0.5 transition-all self-start lg:self-auto"
          >
            <CalendarPlus size={16} strokeWidth={3} />
            تقديم طلب إجازة
          </button>
        </div>

        {/* ── Summary Cards ────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Pending */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:border-amber-500/30 transition-colors group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Clock size={20} className="text-amber-500" />
            </div>
            <div>
              <p className="text-xs font-black text-muted-foreground">
                قيد الانتظار
              </p>
              <p className="text-3xl font-black text-amber-500 leading-none mt-1">
                {totalPending}
              </p>
              <p className="text-[10px] text-muted-foreground mt-1">
                طلبات تحتاج مراجعة
              </p>
            </div>
          </div>

          {/* Approved */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:border-emerald-500/30 transition-colors group">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <CheckCircle size={20} className="text-emerald-500" />
            </div>
            <div>
              <p className="text-xs font-black text-muted-foreground">
                مقبولة
              </p>
              <p className="text-3xl font-black text-emerald-500 leading-none mt-1">
                {totalApproved}
              </p>
              <p className="text-[10px] text-muted-foreground mt-1">
                طلبات تمت الموافقة عليها
              </p>
            </div>
          </div>

          {/* Rejected */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:border-red-500/30 transition-colors group">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <XCircle size={20} className="text-red-500" />
            </div>
            <div>
              <p className="text-xs font-black text-muted-foreground">
                مرفوضة
              </p>
              <p className="text-3xl font-black text-red-500 leading-none mt-1">
                {totalRejected}
              </p>
              <p className="text-[10px] text-muted-foreground mt-1">
                طلبات تم رفضها
              </p>
            </div>
          </div>
        </div>

        {/* ── Filter Bar ─────────────────────────────────────────────── */}
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">
                حسب الحالة
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none"
              >
                <option value="all">كل الحالات</option>
                <option value="pending">قيد الانتظار</option>
                <option value="approved">مقبول</option>
                <option value="rejected">مرفوض</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">
                نوع الإجازة
              </label>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none"
              >
                <option value="all">كل الأنواع</option>
                <option value="سنوية">سنوية</option>
                <option value="مرضية">مرضية</option>
                <option value="طارئة">طارئة</option>
                <option value="أمومة">أمومة</option>
                <option value="أبوة">أبوة</option>
                <option value="بدون راتب">بدون راتب</option>
              </select>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-red-hot text-white px-4 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all">
                <Filter size={15} /> تصفية النتائج
              </button>
              <button
                onClick={() => {
                  setStatusFilter("all");
                  setTypeFilter("all");
                  setSearch("");
                }}
                className="flex items-center justify-center gap-2 bg-bg3 hover:bg-border border border-border px-4 py-2.5 rounded-xl text-sm font-bold text-foreground transition-all"
              >
                إعادة ضبط
              </button>
            </div>
          </div>
        </div>

        {/* ── Table Container ────────────────────────────────────────── */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">
          {/* Table Title & Toolbar */}
          <div className="px-5 py-4 border-b border-border flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-bg3/10">
            <h2 className="font-black text-sm flex items-center gap-2 text-foreground">
              <CalendarDays size={16} className="text-primary" />
              طلبات الإجازات قيد الانتظار والمنتظرة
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
                  placeholder="ابحث بالاسم أو الكود..."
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
                  <option value="50">50</option>
                </select>
                <span>سجلات</span>
              </div>
            </div>
          </div>

          {/* Export Buttons Bar */}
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
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground w-48">
                    الموظف
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground">
                    نوع الإجازة
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground">
                    بداية الإجازة
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground">
                    نهاية الإجازة
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground text-center">
                    الأيام
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground">
                    السبب
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground text-center">
                    الحالة
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground w-36 text-center">
                    العمليات
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-16 text-center">
                      <div className="flex flex-col items-center gap-3 text-muted-foreground">
                        <CalendarDays
                          size={36}
                          className="opacity-20"
                        />
                        <p className="text-sm font-bold">
                          لا توجد بيانات متاحة في هذا الجدول
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filtered.map((req) => {
                    const sc = statusConfig[req.status];
                    return (
                      <tr
                        key={req.id}
                        className="hover:bg-bg3/20 transition-colors"
                      >
                        {/* Employee */}
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black text-sm shrink-0 border border-primary/20">
                              {req.employeeName.charAt(0)}
                            </div>
                            <div>
                              <p className="font-black text-foreground text-xs">
                                {req.employeeName}
                              </p>
                              <p className="text-[10px] font-bold text-muted-foreground mt-0.5">
                                {req.employeeCode}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Leave Type */}
                        <td className="px-5 py-3">
                          <span
                            className={`inline-flex items-center gap-1 border px-2.5 py-1 rounded-lg text-[10px] font-black ${
                              leaveTypeColors[req.leaveType]
                            }`}
                          >
                            {req.leaveType}
                          </span>
                        </td>

                        {/* Start Date */}
                        <td
                          className="px-5 py-3 text-xs font-semibold text-muted-foreground whitespace-nowrap"
                          dir="ltr"
                        >
                          {req.startDate}
                        </td>

                        {/* End Date */}
                        <td
                          className="px-5 py-3 text-xs font-semibold text-muted-foreground whitespace-nowrap"
                          dir="ltr"
                        >
                          {req.endDate}
                        </td>

                        {/* Days */}
                        <td className="px-5 py-3 text-center">
                          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-bg3/60 border border-border font-black text-foreground text-xs">
                            {req.days}
                          </span>
                        </td>

                        {/* Reason */}
                        <td className="px-5 py-3 text-xs font-semibold text-muted-foreground max-w-[180px] truncate">
                          {req.reason}
                        </td>

                        {/* Status */}
                        <td className="px-5 py-3 text-center">
                          <span
                            className={`inline-flex items-center justify-center gap-1 rounded-full px-3 py-1 text-[10px] font-black ${sc.className}`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${sc.dot} inline-block`}
                            />
                            {sc.label}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="px-5 py-3">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              className="w-7 h-7 rounded bg-blue-500/10 text-blue-500 hover:bg-blue-500 hover:text-white flex items-center justify-center transition-colors border border-blue-500/20"
                              title="عرض التفاصيل"
                            >
                              <Eye size={13} />
                            </button>
                            {req.status === "pending" && (
                              <>
                                <button
                                  className="w-7 h-7 rounded bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white flex items-center justify-center transition-colors border border-emerald-500/20"
                                  title="قبول الطلب"
                                >
                                  <CheckCircle size={13} />
                                </button>
                                <button
                                  className="w-7 h-7 rounded bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors border border-red-500/20"
                                  title="رفض الطلب"
                                >
                                  <XCircle size={13} />
                                </button>
                              </>
                            )}
                            <button
                              className="w-7 h-7 rounded bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors border border-red-500/20"
                              title="حذف"
                            >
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

          {/* Footer / Pagination */}
          <div className="p-4 border-t border-border flex items-center justify-between text-xs font-bold text-muted-foreground bg-bg3/10">
            <span>
              عرض من 1 إلى {filtered.length} من أصل{" "}
              {LEAVE_REQUESTS.length} سجل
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
