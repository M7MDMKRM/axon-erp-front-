"use client";

import { useState } from "react";
import {
  CalendarDays, CalendarCheck, FileUp, CalendarRange, ArrowLeftRight,
  Search, Printer, FileText, FileSpreadsheet, Copy, Save
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface AttendanceRecord {
  id: string;
  code: string;
  name: string;
  status: "حاضر (Present)" | "غياب (Absent)" | "إجازة (Leave)" | "تأخير (Late)";
  checkIn: string;
  checkOut: string;
  workHours: number;
  notes: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const ATTENDANCE: AttendanceRecord[] = [
  {
    id: "1",
    code: "EMP-55623",
    name: "Abdo Elbanaa",
    status: "غياب (Absent)",
    checkIn: "",
    checkOut: "",
    workHours: 0,
    notes: "",
  }
];

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function DailyAttendancePage() {
  const [search, setSearch] = useState("");
  const [perPage, setPerPage] = useState("10");
  const [dateStr, setDateStr] = useState("2026-06-30");

  // Filter logic (mocking visual search)
  const filtered = ATTENDANCE.filter(r =>
    search === "" ||
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className="space-y-5 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500"
      dir="rtl"
    >
      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <CalendarCheck size={22} className="text-primary" />
            سجل الحضور والغياب اليومي
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            إثبات وتسجيل حضور وانصراف الموظفين وإجراء التعديلات الفورية للمسير
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="flex items-center gap-2 bg-card hover:bg-bg3 text-foreground border border-border px-4 py-2.5 rounded-xl text-sm font-bold transition-all">
            <FileUp size={15} /> استيراد ملف البصمة
          </button>
          <button className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-indigo-500/20 hover:-translate-y-0.5 transition-all">
            <CalendarRange size={16} strokeWidth={3} />
            عرض الكشف الشهري
          </button>
        </div>
      </div>

      {/* ── Date Picker Filter ─────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <label className="text-xs font-black text-muted-foreground whitespace-nowrap">تاريخ الكشف:</label>
          <input
            type="date"
            value={dateStr}
            onChange={e => setDateStr(e.target.value)}
            className="w-full md:w-48 bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <button className="w-full md:w-auto flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2.5 rounded-xl text-sm font-bold shadow-sm shadow-primary/20 transition-all">
          عرض هذا اليوم
        </button>
      </div>

      {/* ── Main Table Container ───────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">
        
        {/* Table Title & Toolbar */}
        <div className="px-5 py-4 border-b border-border flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-bg3/10">
          <h2 className="font-black text-sm flex items-center gap-2 text-foreground">
            <CalendarDays size={16} className="text-emerald-500" />
            الحضور والغياب ليوم: <span className="text-primary" dir="ltr">{dateStr}</span>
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
                <th className="px-5 py-4 text-xs font-black text-muted-foreground">كود</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground w-40">الحالة</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground w-36">الحضور</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground w-36">الانصراف</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground text-center">ساعات العمل</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground">ملاحظات</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground text-center w-24">حفظ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(r => (
                <tr key={r.id} className="hover:bg-bg3/20 transition-colors">
                  {/* Name */}
                  <td className="px-5 py-3 font-black text-foreground text-xs whitespace-nowrap">
                    {r.name}
                  </td>
                  {/* Code */}
                  <td className="px-5 py-3 font-mono text-xs font-bold text-muted-foreground">
                    {r.code}
                  </td>
                  {/* Status Dropdown */}
                  <td className="px-5 py-3">
                    <select
                      defaultValue={r.status}
                      className="w-full bg-bg3 border border-border rounded-lg px-2 py-2 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none cursor-pointer"
                    >
                      <option value="حاضر (Present)">حاضر (Present)</option>
                      <option value="غياب (Absent)">غياب (Absent)</option>
                      <option value="إجازة (Leave)">إجازة (Leave)</option>
                      <option value="تأخير (Late)">تأخير (Late)</option>
                    </select>
                  </td>
                  {/* Check-In */}
                  <td className="px-5 py-3">
                    <div className="relative">
                      <input
                        type="time"
                        defaultValue={r.checkIn}
                        className="w-full bg-bg3/50 border border-border rounded-lg px-2 py-2 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-center"
                        placeholder="--:--"
                      />
                    </div>
                  </td>
                  {/* Check-Out */}
                  <td className="px-5 py-3">
                    <div className="relative">
                      <input
                        type="time"
                        defaultValue={r.checkOut}
                        className="w-full bg-bg3/50 border border-border rounded-lg px-2 py-2 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-center"
                        placeholder="--:--"
                      />
                    </div>
                  </td>
                  {/* Work Hours */}
                  <td className="px-5 py-3 text-center font-black text-foreground text-xs whitespace-nowrap">
                    {r.workHours} ساعة
                  </td>
                  {/* Notes */}
                  <td className="px-5 py-3">
                    <input
                      type="text"
                      defaultValue={r.notes}
                      placeholder="سبب التأخير أو الغياب..."
                      className="w-full bg-bg3/50 border border-border rounded-lg px-3 py-2 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </td>
                  {/* Action Save */}
                  <td className="px-5 py-3 text-center">
                    <button className="w-8 h-8 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 flex items-center justify-center transition-colors shadow-sm mx-auto" title="حفظ التعديلات">
                      <Save size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border flex items-center justify-between text-xs font-bold text-muted-foreground bg-bg3/10">
          <span>عرض من 1 إلى {filtered.length} من أصل {ATTENDANCE.length} سجل</span>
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
