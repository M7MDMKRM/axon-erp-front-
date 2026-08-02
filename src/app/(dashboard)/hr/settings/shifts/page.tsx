"use client";

import { useState } from "react";
import {
  Clock, Plus, Pencil, Trash2, X, Check,
  Copy, Download, Printer, Search, ChevronDown,
  Sun, Moon, Sunset, CalendarDays, Timer, Coffee
} from "lucide-react";

// ── Types ────────────────────────────────────────────────────────────────────
interface Shift {
  id: number;
  name: string;
  startTime: string;   // "HH:MM"
  endTime: string;     // "HH:MM"
  gracePeriod: number; // minutes
  totalHours: string;  // "H:MM"
  weeklyOff: string;   // e.g. "المنتظم"
  type: "morning" | "evening" | "night";
}

// ── Mock Data ─────────────────────────────────────────────────────────────────
const INITIAL_SHIFTS: Shift[] = [
  {
    id: 1,
    name: "الشفت الصباحي الكلاسيكي",
    startTime: "14:00",
    endTime:   "22:00",
    gracePeriod: 25,
    totalHours: "8:03",
    weeklyOff: "المنتظم",
    type: "evening",
  },
  {
    id: 2,
    name: "الشفت الصباحي الكلاسيكي",
    startTime: "08:00",
    endTime:   "17:00",
    gracePeriod: 15,
    totalHours: "8:03",
    weeklyOff: "الجديدة",
    type: "morning",
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
function fmt12(time: string) {
  const [hStr, mStr] = time.split(":");
  const h = parseInt(hStr, 10);
  const m = mStr;
  const period = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  return `${period} ${String(h12).padStart(2, "0")}:${m}`;
}

function calcHours(start: string, end: string) {
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  let mins = (eh * 60 + em) - (sh * 60 + sm);
  if (mins < 0) mins += 24 * 60;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}:${String(m).padStart(2, "0")}`;
}

function ShiftIcon({ type }: { type: Shift["type"] }) {
  if (type === "morning") return <Sun size={15} className="text-amber-400" />;
  if (type === "evening") return <Sunset size={15} className="text-orange-400" />;
  return <Moon size={15} className="text-indigo-400" />;
}

// ── Modal ─────────────────────────────────────────────────────────────────────
function ShiftModal({
  shift,
  onClose,
  onSave,
}: {
  shift?: Shift;
  onClose: () => void;
  onSave: (data: Omit<Shift, "id">) => void;
}) {
  const isEdit = !!shift;
  const [form, setForm] = useState({
    name:        shift?.name        ?? "",
    startTime:   shift?.startTime   ?? "08:00",
    endTime:     shift?.endTime     ?? "17:00",
    gracePeriod: shift?.gracePeriod ?? 15,
    weeklyOff:   shift?.weeklyOff   ?? "المنتظم",
    type:        shift?.type        ?? ("morning" as Shift["type"]),
  });

  const totalHours = calcHours(form.startTime, form.endTime);
  const set = (k: keyof typeof form, v: any) => setForm((p) => ({ ...p, [k]: v }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-border rounded-2xl shadow-2xl w-full max-w-lg mx-4 z-10 animate-in fade-in zoom-in-95 duration-200">

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-base font-black text-foreground flex items-center gap-2">
            <Clock size={18} className="text-red" />
            {isEdit ? "تعديل فترة العمل" : "إضافة فترة عمل جديدة"}
          </h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-bg3 text-muted-foreground hover:text-foreground transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">

          {/* Shift Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-muted-foreground">اسم الوردية *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="مثال: الشفت الصباحي الأول"
              className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-red/50 transition-colors"
            />
          </div>

          {/* Shift Type */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-muted-foreground">نوع الشفت</label>
            <div className="grid grid-cols-3 gap-2">
              {(["morning", "evening", "night"] as const).map((t) => {
                const labels: Record<string, string> = { morning: "صباحي", evening: "مسائي", night: "ليلي" };
                const icons = { morning: <Sun size={14} className="text-amber-400" />, evening: <Sunset size={14} className="text-orange-400" />, night: <Moon size={14} className="text-indigo-400" /> };
                return (
                  <button
                    key={t}
                    onClick={() => set("type", t)}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                      form.type === t
                        ? "border-red/50 bg-red/10 text-red"
                        : "border-border bg-bg3 text-muted-foreground hover:border-border hover:text-foreground"
                    }`}
                  >
                    {icons[t]} {labels[t]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Times */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                <Clock size={11} /> وقت بدء العمل
              </label>
              <input
                type="time"
                value={form.startTime}
                onChange={(e) => set("startTime", e.target.value)}
                className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                <Clock size={11} /> وقت انتهاء العمل
              </label>
              <input
                type="time"
                value={form.endTime}
                onChange={(e) => set("endTime", e.target.value)}
                className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors"
              />
            </div>
          </div>

          {/* Calculated Hours Display */}
          <div className="bg-bg3 border border-border rounded-xl px-4 py-3 flex items-center justify-between">
            <span className="text-xs font-bold text-muted-foreground flex items-center gap-2">
              <Timer size={13} /> إجمالي ساعات العمل (محسوبة تلقائياً)
            </span>
            <span className="text-sm font-black text-red">{totalHours} ساعة</span>
          </div>

          {/* Grace Period + Weekly Off */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                <Coffee size={11} /> فترة السماح (دقيقة)
              </label>
              <input
                type="number"
                min={0}
                max={60}
                value={form.gracePeriod}
                onChange={(e) => set("gracePeriod", Number(e.target.value))}
                className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                <CalendarDays size={11} /> العطلة الأسبوعية
              </label>
              <select
                value={form.weeklyOff}
                onChange={(e) => set("weeklyOff", e.target.value)}
                className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors"
              >
                <option>المنتظم</option>
                <option>الجديدة</option>
                <option>الجمعة والسبت</option>
                <option>السبت والأحد</option>
                <option>الجمعة فقط</option>
              </select>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-6 border-t border-border">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-border text-sm font-bold text-muted-foreground hover:bg-bg3 hover:text-foreground transition-all"
          >
            إلغاء
          </button>
          <button
            onClick={() => {
              onSave({ ...form, totalHours });
              onClose();
            }}
            disabled={!form.name.trim()}
            className="px-5 py-2.5 rounded-xl bg-red text-white text-sm font-bold shadow-md shadow-red/20 hover:bg-red-hot hover:-translate-y-0.5 transition-all flex items-center gap-2 disabled:opacity-50 disabled:pointer-events-none"
          >
            <Check size={16} />
            {isEdit ? "حفظ التعديلات" : "إضافة الوردية"}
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
          <p className="font-black text-foreground">حذف الوردية</p>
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
export default function ShiftsPage() {
  const [shifts, setShifts]           = useState<Shift[]>(INITIAL_SHIFTS);
  const [showAdd, setShowAdd]         = useState(false);
  const [editShift, setEditShift]     = useState<Shift | null>(null);
  const [deleteShift, setDeleteShift] = useState<Shift | null>(null);
  const [search, setSearch]           = useState("");
  const [perPage, setPerPage]         = useState(10);

  const filtered = shifts.filter(
    (s) =>
      s.name.includes(search) ||
      s.weeklyOff.includes(search) ||
      fmt12(s.startTime).includes(search) ||
      fmt12(s.endTime).includes(search)
  );

  const handleAdd  = (data: Omit<Shift, "id">) => setShifts((p) => [...p, { ...data, id: Date.now() }]);
  const handleEdit = (data: Omit<Shift, "id">) => {
    if (!editShift) return;
    setShifts((p) => p.map((s) => (s.id === editShift.id ? { ...data, id: s.id } : s)));
    setEditShift(null);
  };
  const handleDelete = () => {
    if (!deleteShift) return;
    setShifts((p) => p.filter((s) => s.id !== deleteShift.id));
    setDeleteShift(null);
  };

  return (
    <>
      {showAdd   && <ShiftModal onClose={() => setShowAdd(false)} onSave={handleAdd} />}
      {editShift && <ShiftModal shift={editShift} onClose={() => setEditShift(null)} onSave={handleEdit} />}
      {deleteShift && <DeleteConfirm name={deleteShift.name} onConfirm={handleDelete} onCancel={() => setDeleteShift(null)} />}

      <div className="space-y-6 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">

        {/* ── Page Header ─────────────────────────────────── */}
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black text-foreground flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-red/10 border border-red/20 flex items-center justify-center">
                  <Clock size={20} className="text-red" />
                </span>
                فترات العمل (Shifts)
              </h1>
              <p className="text-sm text-muted-foreground mt-2 font-medium">
                إدارة فترات إرشادات العمل اليومية المتوفرة للموظفين
              </p>
            </div>
            <button
              onClick={() => setShowAdd(true)}
              className="flex items-center gap-2 bg-red text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-red/20 hover:bg-red-hot hover:-translate-y-0.5 transition-all shrink-0"
            >
              <Plus size={16} />
              إضافة فترة عمل
            </button>
          </div>
        </div>

        {/* ── Shifts Table ─────────────────────────────────── */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">

          {/* Section title */}
          <div className="px-5 pt-5 pb-0">
            <h2 className="text-sm font-black text-foreground flex items-center gap-2 mb-4">
              <span className="w-2 h-5 bg-red rounded-full" />
              فترات العمل الحالية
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
                  placeholder="بحث السجلات..."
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
                  <th className="px-5 py-3.5">اسم الوردية</th>
                  <th className="px-5 py-3.5">وقت بدء العمل</th>
                  <th className="px-5 py-3.5">وقت انتهاء العمل</th>
                  <th className="px-5 py-3.5 text-center">فترة السماح (دقيقة)</th>
                  <th className="px-5 py-3.5 text-center">ساعات العمل الكاملة</th>
                  <th className="px-5 py-3.5 text-center">العطلة الأسبوعية</th>
                  <th className="px-5 py-3.5 text-center">الخصائص</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-16 text-center text-muted-foreground font-bold">
                      لا توجد ورديات مسجلة. أضف وردية جديدة للبدء.
                    </td>
                  </tr>
                ) : (
                  filtered.slice(0, perPage).map((shift) => (
                    <tr key={shift.id} className="hover:bg-bg3/50 transition-colors group">

                      {/* Name */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition-colors group-hover:scale-105 duration-200 ${
                            shift.type === "morning" ? "bg-amber-500/10 border-amber-500/20" :
                            shift.type === "evening" ? "bg-orange-500/10 border-orange-500/20" :
                                                       "bg-indigo-500/10 border-indigo-500/20"
                          }`}>
                            <ShiftIcon type={shift.type} />
                          </div>
                          <p className="font-bold text-foreground">{shift.name}</p>
                        </div>
                      </td>

                      {/* Start */}
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-black text-foreground bg-bg3 px-2.5 py-1.5 rounded-lg border border-border">
                          <Clock size={11} className="text-muted-foreground" />
                          {fmt12(shift.startTime)}
                        </span>
                      </td>

                      {/* End */}
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-black text-foreground bg-bg3 px-2.5 py-1.5 rounded-lg border border-border">
                          <Clock size={11} className="text-muted-foreground" />
                          {fmt12(shift.endTime)}
                        </span>
                      </td>

                      {/* Grace Period */}
                      <td className="px-5 py-4 text-center">
                        <span className="text-xs font-bold text-muted-foreground bg-bg3 px-2.5 py-1 rounded-lg border border-border">
                          {shift.gracePeriod} دقيقة
                        </span>
                      </td>

                      {/* Total Hours */}
                      <td className="px-5 py-4 text-center">
                        <span className="inline-flex items-center gap-1.5 text-xs font-black text-red bg-red/10 border border-red/20 px-2.5 py-1 rounded-lg">
                          <Timer size={11} />
                          {shift.totalHours} ساعات
                        </span>
                      </td>

                      {/* Weekly Off */}
                      <td className="px-5 py-4 text-center">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-black border bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                          {shift.weeklyOff}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => setEditShift(shift)}
                            className="p-1.5 rounded-lg border border-border text-muted-foreground hover:border-red/40 hover:text-red hover:bg-red/5 transition-all"
                            title="تعديل"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            onClick={() => setDeleteShift(shift)}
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
            <span>عرض من 1 إلى {Math.min(filtered.length, perPage)} من أصل {filtered.length} سجل</span>
            <div className="flex gap-1">
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 disabled:opacity-40" disabled>الأول</button>
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 disabled:opacity-40" disabled>السابق</button>
              <button className="px-3 py-1.5 rounded-lg bg-red text-white shadow-sm">1</button>
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 disabled:opacity-40" disabled>التالي</button>
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 disabled:opacity-40" disabled>الأخير</button>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}
