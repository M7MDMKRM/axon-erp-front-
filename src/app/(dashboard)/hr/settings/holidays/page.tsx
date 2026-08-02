"use client";

import { useState } from "react";
import {
  Palmtree, Plus, Pencil, Trash2, X, Check,
  Copy, Download, Printer, Search, ChevronDown,
  Calendar, RotateCcw, CalendarDays
} from "lucide-react";

// ── Types ────────────────────────────────────────────────────────────────────
interface Holiday {
  id: number;
  name: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
  duration: number;  // Days
  isRecurring: boolean;
}

// ── Mock Data ─────────────────────────────────────────────────────────────────
// Starting with an empty array to match the screenshot "لا توجد بيانات متاحة"
const INITIAL_HOLIDAYS: Holiday[] = [];

// ── Helpers ───────────────────────────────────────────────────────────────────
function calculateDuration(start: string, end: string) {
  if (!start || !end) return 0;
  const d1 = new Date(start);
  const d2 = new Date(end);
  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // Inclusive of start day
  return diffDays;
}

// ── Modal ─────────────────────────────────────────────────────────────────────
function HolidayModal({
  holiday,
  onClose,
  onSave,
}: {
  holiday?: Holiday;
  onClose: () => void;
  onSave: (data: Omit<Holiday, "id" | "duration">) => void;
}) {
  const isEdit = !!holiday;
  const [form, setForm] = useState({
    name:        holiday?.name        ?? "",
    startDate:   holiday?.startDate   ?? "",
    endDate:     holiday?.endDate     ?? "",
    isRecurring: holiday?.isRecurring ?? false,
  });

  const duration = calculateDuration(form.startDate, form.endDate);
  const set = (k: keyof typeof form, v: any) => setForm((p) => ({ ...p, [k]: v }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-border rounded-2xl shadow-2xl w-full max-w-lg mx-4 z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-base font-black text-foreground flex items-center gap-2">
            <Palmtree size={18} className="text-red" />
            {isEdit ? "تعديل العطلة الرسمية" : "إضافة عطلة رسمية"}
          </h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-bg3 text-muted-foreground hover:text-foreground transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          
          {/* Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
              <Palmtree size={12} /> اسم العطلة *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="مثال: عيد الفطر المبارك"
              className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-red/50 transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Start Date */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                <Calendar size={12} /> تاريخ البدء
              </label>
              <input
                type="date"
                value={form.startDate}
                onChange={(e) => set("startDate", e.target.value)}
                className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors"
              />
            </div>

            {/* End Date */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                <Calendar size={12} /> تاريخ الانتهاء
              </label>
              <input
                type="date"
                value={form.endDate}
                onChange={(e) => set("endDate", e.target.value)}
                className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Display Calculated Duration */}
            <div className="bg-bg3 border border-border rounded-xl px-4 py-2.5 flex items-center justify-between mt-1">
              <span className="text-xs font-bold text-muted-foreground flex items-center gap-2">
                <CalendarDays size={13} /> مدة الإجازة
              </span>
              <span className="text-sm font-black text-red">
                {form.startDate && form.endDate && duration > 0 ? `${duration} يوم` : "-"}
              </span>
            </div>

            {/* Recurring Status */}
            <div className="flex items-center justify-between bg-bg3 border border-border rounded-xl px-4 py-2.5 mt-1">
              <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                <RotateCcw size={12} /> تكرار سنوي
              </span>
              <button
                onClick={() => set("isRecurring", !form.isRecurring)}
                className={`relative w-11 h-6 rounded-full transition-all duration-300 ${
                  form.isRecurring ? "bg-red shadow-md shadow-red/30" : "bg-border"
                }`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300 ${
                    form.isRecurring ? "right-0.5" : "left-0.5"
                  }`}
                />
              </button>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-6 border-t border-border">
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl border border-border text-sm font-bold text-muted-foreground hover:bg-bg3 hover:text-foreground transition-all">إلغاء</button>
          <button
            onClick={() => { onSave(form); onClose(); }}
            disabled={!form.name.trim() || !form.startDate || !form.endDate}
            className="px-5 py-2.5 rounded-xl bg-red text-white text-sm font-bold shadow-md shadow-red/20 hover:bg-red-hot hover:-translate-y-0.5 transition-all flex items-center gap-2 disabled:opacity-50 disabled:pointer-events-none"
          >
            <Check size={16} />
            {isEdit ? "حفظ التعديلات" : "إضافة العطلة"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Delete Confirm ─────────────────────────────────────────────────────────────
function DeleteConfirm({ name, onConfirm, onCancel }: { name: string; onConfirm: () => void; onCancel: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative bg-card border border-red/30 rounded-2xl shadow-2xl w-full max-w-sm mx-4 z-10 animate-in fade-in zoom-in-95 duration-200 p-6 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-red/10 border border-red/20 flex items-center justify-center mx-auto">
          <Trash2 size={24} className="text-red" />
        </div>
        <div>
          <p className="font-black text-foreground">حذف العطلة الرسمية</p>
          <p className="text-sm text-muted-foreground mt-1">
            هل أنت متأكد من حذف <span className="font-bold text-foreground">"{name}"</span>؟
            <br />لا يمكن التراجع عن هذا الإجراء.
          </p>
        </div>
        <div className="flex gap-3 justify-center">
          <button onClick={onCancel} className="px-5 py-2.5 rounded-xl border border-border text-sm font-bold text-muted-foreground hover:bg-bg3 transition-all">إلغاء</button>
          <button onClick={onConfirm} className="px-5 py-2.5 rounded-xl bg-red text-white text-sm font-bold shadow-md shadow-red/20 hover:bg-red-hot transition-all">نعم، احذف</button>
        </div>
      </div>
    </div>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function HolidaysPage() {
  const [holidays, setHolidays]           = useState<Holiday[]>(INITIAL_HOLIDAYS);
  const [showAdd, setShowAdd]             = useState(false);
  const [editHoliday, setEditHoliday]     = useState<Holiday | null>(null);
  const [deleteHoliday, setDeleteHoliday] = useState<Holiday | null>(null);
  const [search, setSearch]               = useState("");
  const [perPage, setPerPage]             = useState(10);

  const filtered = holidays.filter(
    (h) => h.name.includes(search)
  );

  const handleAdd  = (data: Omit<Holiday, "id" | "duration">) => {
    setHolidays((p) => [...p, { ...data, duration: calculateDuration(data.startDate, data.endDate), id: Date.now() }]);
  };
  const handleEdit = (data: Omit<Holiday, "id" | "duration">) => {
    if (!editHoliday) return;
    setHolidays((p) => p.map((h) => (h.id === editHoliday.id ? { ...data, duration: calculateDuration(data.startDate, data.endDate), id: h.id } : h)));
    setEditHoliday(null);
  };
  const handleDelete = () => {
    if (!deleteHoliday) return;
    setHolidays((p) => p.filter((h) => h.id !== deleteHoliday.id));
    setDeleteHoliday(null);
  };

  return (
    <>
      {showAdd && <HolidayModal onClose={() => setShowAdd(false)} onSave={handleAdd} />}
      {editHoliday && <HolidayModal holiday={editHoliday} onClose={() => setEditHoliday(null)} onSave={handleEdit} />}
      {deleteHoliday && <DeleteConfirm name={deleteHoliday.name} onConfirm={handleDelete} onCancel={() => setDeleteHoliday(null)} />}

      <div className="space-y-6 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">

        {/* ── Page Header ─────────────────────────────────── */}
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black text-foreground flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-red/10 border border-red/20 flex items-center justify-center">
                  <Palmtree size={20} className="text-red" />
                </span>
                إدارة العطلات الرسمية
              </h1>
              <p className="text-sm text-muted-foreground mt-2 font-medium">
                تسجيل الأعياد والإجازات العامة وأثرها التلقائي على سجلات حضور وانصراف الموظفين
              </p>
            </div>
            <button
              onClick={() => setShowAdd(true)}
              className="flex items-center gap-2 bg-red text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-red/20 hover:bg-red-hot hover:-translate-y-0.5 transition-all shrink-0"
            >
              <Plus size={16} />
              إضافة عطلة رسمية
            </button>
          </div>
        </div>

        {/* ── Holidays Table ──────────────────────────────── */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">

          {/* Section title */}
          <div className="px-5 pt-5 pb-0">
            <h2 className="text-sm font-black text-foreground flex items-center gap-2 mb-4">
              <span className="w-2 h-5 bg-red rounded-full" />
              العطلات الرسمية المسجلة
            </h2>
          </div>

          {/* Toolbar */}
          <div className="px-5 pb-4 flex flex-wrap items-center justify-between gap-3 border-b border-border">
            {/* Export */}
            <div className="flex flex-wrap gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-bold text-muted-foreground hover:bg-bg3 hover:text-foreground transition-colors">
                <Copy size={13} /> نسخ
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-500/30 text-xs font-bold text-emerald-500 hover:bg-emerald-500/10 transition-colors">
                <Download size={13} /> Excel
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red/30 text-xs font-bold text-red hover:bg-red/10 transition-colors">
                <Download size={13} /> PDF
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-bold text-muted-foreground hover:bg-bg3 hover:text-foreground transition-colors">
                <Printer size={13} /> طباعة
              </button>
            </div>

            {/* Per-page + Search */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                <span>عرض</span>
                <div className="relative">
                  <select
                    value={perPage}
                    onChange={(e) => setPerPage(Number(e.target.value))}
                    className="appearance-none bg-bg3 border border-border rounded-lg px-3 py-1.5 pr-7 text-xs font-bold text-foreground focus:outline-none focus:border-red/50 cursor-pointer transition-colors"
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                  </select>
                  <ChevronDown size={12} className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                </div>
                <span>سجلات</span>
              </div>
              <div className="flex items-center gap-2 bg-bg3 border border-border rounded-xl px-3 py-2 focus-within:border-red/50 transition-colors">
                <Search size={13} className="text-muted-foreground shrink-0" />
                <input
                  type="text"
                  placeholder="البحث السريع..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-transparent text-xs font-medium text-foreground placeholder:text-muted-foreground focus:outline-none w-40"
                />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left rtl:text-right">
              <thead className="bg-bg3 text-muted-foreground font-black border-b border-border text-xs">
                <tr>
                  <th className="px-5 py-3.5">اسم العطلة</th>
                  <th className="px-5 py-3.5 text-center">تاريخ البدء</th>
                  <th className="px-5 py-3.5 text-center">تاريخ الانتهاء</th>
                  <th className="px-5 py-3.5 text-center">مدة الإجازة</th>
                  <th className="px-5 py-3.5 text-center">تكرار سنوي</th>
                  <th className="px-5 py-3.5 text-center">العمليات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-8 text-center text-muted-foreground font-bold bg-bg3/20">
                      لا توجد بيانات متاحة في هذا الجدول
                    </td>
                  </tr>
                ) : (
                  filtered.slice(0, perPage).map((h) => (
                    <tr key={h.id} className="hover:bg-bg3/50 transition-colors group">
                      
                      {/* Name */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-red/10 flex items-center justify-center shrink-0 border border-red/20 group-hover:scale-110 transition-transform">
                            <Palmtree size={14} className="text-red" />
                          </div>
                          <p className="font-bold text-foreground">{h.name}</p>
                        </div>
                      </td>

                      {/* Start Date */}
                      <td className="px-5 py-4 text-center">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground bg-bg3 px-2 py-1 rounded-md border border-border">
                          <Calendar size={12} />
                          {h.startDate}
                        </span>
                      </td>

                      {/* End Date */}
                      <td className="px-5 py-4 text-center">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground bg-bg3 px-2 py-1 rounded-md border border-border">
                          <Calendar size={12} />
                          {h.endDate}
                        </span>
                      </td>

                      {/* Duration */}
                      <td className="px-5 py-4 text-center">
                        <span className="text-xs font-black text-foreground bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-2 py-1 rounded-md">
                          {h.duration} يوم
                        </span>
                      </td>

                      {/* Recurring */}
                      <td className="px-5 py-4 text-center">
                        {h.isRecurring ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black border bg-amber-500/10 text-amber-500 border-amber-500/20">
                            <RotateCcw size={10} /> نعم
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-black border bg-gray-500/10 text-gray-400 border-gray-500/20">
                            لا
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => setEditHoliday(h)}
                            className="p-1.5 rounded-lg border border-border text-muted-foreground hover:border-red/40 hover:text-red hover:bg-red/5 transition-all"
                            title="تعديل"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            onClick={() => setDeleteHoliday(h)}
                            className="p-1.5 rounded-lg border border-border text-muted-foreground hover:border-red/40 hover:text-red hover:bg-red/5 transition-all"
                            title="حذف"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 border-t border-border flex flex-wrap justify-between items-center gap-3 text-xs font-bold text-muted-foreground bg-bg3/30">
            <span>عرض من {filtered.length === 0 ? 0 : 1} إلى {Math.min(filtered.length, perPage)} من أصل {filtered.length} سجل</span>
            <div className="flex gap-1">
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 disabled:opacity-40" disabled>الأول</button>
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 disabled:opacity-40" disabled>السابق</button>
              <button className="px-3 py-1.5 rounded-lg bg-red text-white shadow-sm disabled:opacity-40" disabled={filtered.length === 0}>1</button>
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 disabled:opacity-40" disabled>التالي</button>
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 disabled:opacity-40" disabled>الأخير</button>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}
