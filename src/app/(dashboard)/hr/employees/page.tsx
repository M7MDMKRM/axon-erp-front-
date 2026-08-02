"use client";

import { useState } from "react";
import {
  Users, UserPlus, Search, Printer, FileText, FileSpreadsheet, Copy, 
  Trash2, Edit, Eye, CalendarClock, Filter, RotateCcw
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Employee {
  id: string;
  code: string;
  name: string;
  phone: string;
  department: string;
  jobTitle: string;
  branch: string;
  salary: number;
  hireDate: string;
  status: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const EMPLOYEES: Employee[] = [
  {
    id: "1",
    code: "EMP-55623",
    name: "Abdo Elbanaa",
    phone: "01200832506",
    department: "الإدارة العامة",
    jobTitle: "المدير التنفيذي",
    branch: "الفرع الرئيسي",
    salary: 7500.00,
    hireDate: "2026-06-29",
    status: "نشط / مثبت",
  },
];

const fmt = (n: number) => n.toLocaleString("ar-EG", { minimumFractionDigits: 2 });

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function EmployeesDirectoryPage() {
  const [search, setSearch] = useState("");
  const [perPage, setPerPage] = useState("10");

  const [branchFilter, setBranchFilter] = useState("all");
  const [deptFilter, setDeptFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = EMPLOYEES.filter(e => {
    const q = search.toLowerCase();
    return (
      q === "" ||
      e.name.toLowerCase().includes(q) ||
      e.code.toLowerCase().includes(q) ||
      e.phone.includes(search)
    );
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
            <Users size={22} className="text-primary" />
            إدارة الموظفين
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            قائمة وملفات الموظفين المعينين بالمؤسسة وضم رواتبهم الأساسية
          </p>
        </div>

        <div>
          <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/20 hover:-translate-y-0.5 transition-all">
            <UserPlus size={16} strokeWidth={3} />
            إضافة موظف جديد
          </button>
        </div>
      </div>

      {/* ── Filter Bar ─────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          
          <div className="space-y-1.5">
            <label className="text-xs font-black text-muted-foreground">حسب الفرع</label>
            <select
              value={branchFilter}
              onChange={e => setBranchFilter(e.target.value)}
              className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none"
            >
              <option value="all">كل الفروع</option>
              <option value="main">الفرع الرئيسي</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-black text-muted-foreground">حسب الإدارة</label>
            <select
              value={deptFilter}
              onChange={e => setDeptFilter(e.target.value)}
              className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none"
            >
              <option value="all">كل الإدارات</option>
              <option value="hr">الإدارة العامة</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-black text-muted-foreground">حالة التوظيف</label>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none"
            >
              <option value="all">كل الحالات</option>
              <option value="active">نشط / مثبت</option>
              <option value="inactive">مستقيل</option>
            </select>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all">
              <Filter size={15} /> تصفية النتائج
            </button>
            <button className="flex items-center justify-center gap-2 bg-bg3 hover:bg-border border border-border px-4 py-2.5 rounded-xl text-sm font-bold text-foreground transition-all">
              إعادة ضبط
            </button>
          </div>

        </div>
      </div>

      {/* ── Table Container ────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">
        
        {/* Table Title & Toolbar */}
        <div className="px-5 py-4 border-b border-border flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-bg3/10">
          <h2 className="font-black text-sm flex items-center gap-2 text-foreground">
            <Users size={16} className="text-emerald-500" />
            قائمة ملفات الموظفين
          </h2>
          
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-muted-foreground">البحث السريع:</span>
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="bg-bg3/50 border border-border rounded-lg px-3 py-1.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary w-48"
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
                <th className="px-5 py-4 text-xs font-black text-muted-foreground w-48">الموظف</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground">الكود</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground">الإدارة</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground">المسمى الوظيفي</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground">الفرع</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground">الراتب الأساسي</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground">تاريخ التعيين</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground text-center">الحالة</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground w-36 text-center">العمليات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(emp => (
                <tr key={emp.id} className="hover:bg-bg3/20 transition-colors">
                  {/* Name & Avatar */}
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-black text-sm shrink-0 border border-emerald-500/20">
                        {emp.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-foreground text-xs">{emp.name}</p>
                        <p className="text-[10px] font-bold text-muted-foreground mt-0.5">{emp.phone}</p>
                      </div>
                    </div>
                  </td>
                  {/* Code */}
                  <td className="px-5 py-3 font-mono text-xs font-bold text-muted-foreground">
                    {emp.code}
                  </td>
                  {/* Department */}
                  <td className="px-5 py-3 text-xs font-semibold text-muted-foreground">
                    {emp.department}
                  </td>
                  {/* Job Title */}
                  <td className="px-5 py-3 text-xs font-bold text-foreground">
                    {emp.jobTitle}
                  </td>
                  {/* Branch */}
                  <td className="px-5 py-3 text-xs font-semibold text-muted-foreground">
                    {emp.branch}
                  </td>
                  {/* Salary */}
                  <td className="px-5 py-3 font-black text-foreground whitespace-nowrap">
                    {fmt(emp.salary)} <span className="text-[10px] font-bold text-muted-foreground">ج.م</span>
                  </td>
                  {/* Hire Date */}
                  <td className="px-5 py-3 text-xs font-semibold text-muted-foreground whitespace-nowrap" dir="ltr">
                    {emp.hireDate}
                  </td>
                  {/* Status */}
                  <td className="px-5 py-3 text-center">
                    <span className="inline-flex items-center justify-center bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-full px-3 py-1 text-[10px] font-black">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 ml-1.5 inline-block" />
                      {emp.status}
                    </span>
                  </td>
                  {/* Actions */}
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-center gap-1.5">
                      <button className="w-7 h-7 rounded bg-blue-500/10 text-blue-500 hover:bg-blue-500 hover:text-white flex items-center justify-center transition-colors border border-blue-500/20" title="عرض الملف">
                        <Eye size={13} />
                      </button>
                      <button className="w-7 h-7 rounded bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white flex items-center justify-center transition-colors border border-emerald-500/20" title="تعديل">
                        <Edit size={13} />
                      </button>
                      <button className="w-7 h-7 rounded bg-amber-500/10 text-amber-500 hover:bg-amber-500 hover:text-white flex items-center justify-center transition-colors border border-amber-500/20" title="الحضور والرواتب">
                        <CalendarClock size={13} />
                      </button>
                      <button className="w-7 h-7 rounded bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors border border-red-500/20" title="حذف">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border flex items-center justify-between text-xs font-bold text-muted-foreground bg-bg3/10">
          <span>عرض من 1 إلى {filtered.length} من أصل {EMPLOYEES.length} سجل</span>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">الأول</button>
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">السابق</button>
            <button className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground shadow-sm shadow-primary/20 font-black">1</button>
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">التالي</button>
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">الأخير</button>
          </div>
        </div>

      </div>
    </div>
  );
}
