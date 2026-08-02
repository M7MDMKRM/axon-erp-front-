"use client";

import { useState } from "react";
import {
  Briefcase, Plus, Pencil, Trash2, X, Check,
  Copy, Download, Printer, Search, ChevronDown,
  AlignLeft, Award
} from "lucide-react";

// ── Types ────────────────────────────────────────────────────────────────────
interface JobTitle {
  id: number;
  title: string;
  grade: string;
  description: string;
}

// ── Mock Data ─────────────────────────────────────────────────────────────────
const INITIAL_TITLES: JobTitle[] = [
  { id: 1, title: "منسق مكتب التحول", grade: "Grade D", description: "متابعة مبادرات التحول الرقمي وتطبيق النظام الجديد وتدريب الموظفين" },
  { id: 2, title: "مدير مبيعات", grade: "Grade B", description: "الإشراف على عمليات البيع ومندوبي المبيعات" },
  { id: 3, title: "محاسب عام", grade: "Grade B", description: "إعداد فواتير المشتريات ومراجعة المقبوضات والمدفوعات والرواتب" },
  { id: 4, title: "كاشير POS", grade: "Grade C", description: "تشغيل نقاط البيع وتسجيل المبيعات المباشرة للعملاء" },
  { id: 5, title: "المدير التنفيذي", grade: "Grade A", description: "إدارة العمليات الموحدة وتوجيه الإدارات" },
  { id: 6, title: "أمين مخزن", grade: "Grade C", description: "استلام السلع وتخزينها وإرسال طلبات صرف البضاعة" },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
function GradeBadge({ grade }: { grade: string }) {
  const colorMap: Record<string, string> = {
    "Grade A": "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    "Grade B": "bg-amber-500/10 text-amber-500 border-amber-500/20",
    "Grade C": "bg-red/10 text-red border-red/20",
    "Grade D": "bg-gray-500/10 text-gray-400 border-gray-500/20",
  };
  const defaultClass = "bg-gray-500/10 text-gray-400 border-gray-500/20";
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-black border ${colorMap[grade] || defaultClass}`}>
      {grade}
    </span>
  );
}

// ── Modal ─────────────────────────────────────────────────────────────────────
function JobTitleModal({
  jobTitle,
  onClose,
  onSave,
}: {
  jobTitle?: JobTitle;
  onClose: () => void;
  onSave: (data: Omit<JobTitle, "id">) => void;
}) {
  const isEdit = !!jobTitle;
  const [form, setForm] = useState({
    title:       jobTitle?.title       ?? "",
    grade:       jobTitle?.grade       ?? "Grade C",
    description: jobTitle?.description ?? "",
  });

  const set = (k: keyof typeof form, v: string) => setForm((p) => ({ ...p, [k]: v }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-border rounded-2xl shadow-2xl w-full max-w-lg mx-4 z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-base font-black text-foreground flex items-center gap-2">
            <Briefcase size={18} className="text-red" />
            {isEdit ? "تعديل المسمى الوظيفي" : "إضافة مسمى وظيفي جديد"}
          </h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-bg3 text-muted-foreground hover:text-foreground transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          
          {/* Title */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
              <Briefcase size={12} /> المسمى الوظيفي *
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => set("title", e.target.value)}
              placeholder="مثال: مدير موارد بشرية"
              className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-red/50 transition-colors"
            />
          </div>

          {/* Grade */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
              <Award size={12} /> الدرجة الوظيفية
            </label>
            <select
              value={form.grade}
              onChange={(e) => set("grade", e.target.value)}
              className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors"
            >
              <option value="Grade A">Grade A (الإدارة العليا)</option>
              <option value="Grade B">Grade B (الإدارة الوسطى)</option>
              <option value="Grade C">Grade C (الموظفين والمختصين)</option>
              <option value="Grade D">Grade D (العمالة المعاونة)</option>
            </select>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
              <AlignLeft size={12} /> الوصف والمهام الوظيفية
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="اكتب وصفاً مختصراً لمهام الوظيفة..."
              className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-red/50 transition-colors resize-none"
            />
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-6 border-t border-border">
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl border border-border text-sm font-bold text-muted-foreground hover:bg-bg3 hover:text-foreground transition-all">إلغاء</button>
          <button
            onClick={() => { onSave(form); onClose(); }}
            disabled={!form.title.trim()}
            className="px-5 py-2.5 rounded-xl bg-red text-white text-sm font-bold shadow-md shadow-red/20 hover:bg-red-hot hover:-translate-y-0.5 transition-all flex items-center gap-2 disabled:opacity-50 disabled:pointer-events-none"
          >
            <Check size={16} />
            {isEdit ? "حفظ التعديلات" : "إضافة المسمى"}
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
          <p className="font-black text-foreground">حذف المسمى الوظيفي</p>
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
export default function JobTitlesPage() {
  const [titles, setTitles]             = useState<JobTitle[]>(INITIAL_TITLES);
  const [showAdd, setShowAdd]           = useState(false);
  const [editTitle, setEditTitle]       = useState<JobTitle | null>(null);
  const [deleteTitle, setDeleteTitle]   = useState<JobTitle | null>(null);
  const [search, setSearch]             = useState("");
  const [perPage, setPerPage]           = useState(10);

  const filtered = titles.filter(
    (t) =>
      t.title.includes(search) ||
      t.grade.toLowerCase().includes(search.toLowerCase()) ||
      t.description.includes(search)
  );

  const handleAdd  = (data: Omit<JobTitle, "id">) => setTitles((p) => [...p, { ...data, id: Date.now() }]);
  const handleEdit = (data: Omit<JobTitle, "id">) => {
    if (!editTitle) return;
    setTitles((p) => p.map((t) => (t.id === editTitle.id ? { ...data, id: t.id } : t)));
    setEditTitle(null);
  };
  const handleDelete = () => {
    if (!deleteTitle) return;
    setTitles((p) => p.filter((t) => t.id !== deleteTitle.id));
    setDeleteTitle(null);
  };

  return (
    <>
      {showAdd && <JobTitleModal onClose={() => setShowAdd(false)} onSave={handleAdd} />}
      {editTitle && <JobTitleModal jobTitle={editTitle} onClose={() => setEditTitle(null)} onSave={handleEdit} />}
      {deleteTitle && <DeleteConfirm name={deleteTitle.title} onConfirm={handleDelete} onCancel={() => setDeleteTitle(null)} />}

      <div className="space-y-6 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">

        {/* ── Page Header ─────────────────────────────────── */}
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black text-foreground flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-red/10 border border-red/20 flex items-center justify-center">
                  <Briefcase size={20} className="text-red" />
                </span>
                المسميات الوظيفية والتعيينات
              </h1>
              <p className="text-sm text-muted-foreground mt-2 font-medium">
                إدارة المسميات والدرجات الوظيفية للموظفين
              </p>
            </div>
            <button
              onClick={() => setShowAdd(true)}
              className="flex items-center gap-2 bg-red text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-red/20 hover:bg-red-hot hover:-translate-y-0.5 transition-all shrink-0"
            >
              <Plus size={16} />
              إضافة مسمى وظيفي جديد
            </button>
          </div>
        </div>

        {/* ── Job Titles Table ────────────────────────────── */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">

          {/* Section title */}
          <div className="px-5 pt-5 pb-0">
            <h2 className="text-sm font-black text-foreground flex items-center gap-2 mb-4">
              <span className="w-2 h-5 bg-red rounded-full" />
              قائمة المسميات الوظيفية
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
                  <th className="px-5 py-3.5">المسمى الوظيفي</th>
                  <th className="px-5 py-3.5 text-center">الدرجة الوظيفية</th>
                  <th className="px-5 py-3.5 text-center">الوصف والمهام الوظيفية</th>
                  <th className="px-5 py-3.5 text-center">العمليات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-5 py-16 text-center text-muted-foreground font-bold">
                      لا توجد مسميات وظيفية مسجلة.
                    </td>
                  </tr>
                ) : (
                  filtered.slice(0, perPage).map((t) => (
                    <tr key={t.id} className="hover:bg-bg3/50 transition-colors group">
                      
                      {/* Title */}
                      <td className="px-5 py-4">
                        <p className="font-bold text-foreground">{t.title}</p>
                      </td>

                      {/* Grade */}
                      <td className="px-5 py-4 text-center">
                        <GradeBadge grade={t.grade} />
                      </td>

                      {/* Description */}
                      <td className="px-5 py-4 text-center max-w-md">
                        <p className="text-xs font-medium text-muted-foreground truncate" title={t.description}>
                          {t.description}
                        </p>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => setEditTitle(t)}
                            className="p-1.5 rounded-lg border border-border text-muted-foreground hover:border-red/40 hover:text-red hover:bg-red/5 transition-all"
                            title="تعديل"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            onClick={() => setDeleteTitle(t)}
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
