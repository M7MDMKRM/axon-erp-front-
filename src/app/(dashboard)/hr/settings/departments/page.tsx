"use client";

import { useState } from "react";
import {
  Network, Plus, Pencil, Trash2, X, Check,
  Copy, Download, Printer, Search, ChevronDown,
  Building, UserSquare2
} from "lucide-react";

// ── Types ────────────────────────────────────────────────────────────────────
interface Department {
  id: number;
  name: string;
  parentDept: string | null;
  manager: string | null;
}

// ── Mock Data ─────────────────────────────────────────────────────────────────
const INITIAL_DEPTS: Department[] = [
  { id: 1, name: "مكتب التحول الرقمي والتطوير", parentDept: null, manager: null },
  { id: 2, name: "الإدارة المالية", parentDept: null, manager: null },
  { id: 3, name: "الإدارة العامة", parentDept: null, manager: null },
  { id: 4, name: "إدارة المشتريات والمخازن", parentDept: null, manager: null },
  { id: 5, name: "إدارة المبيعات", parentDept: null, manager: null },
];

// ── Modal ─────────────────────────────────────────────────────────────────────
function DepartmentModal({
  department,
  onClose,
  onSave,
  allDepts,
}: {
  department?: Department;
  onClose: () => void;
  onSave: (data: Omit<Department, "id">) => void;
  allDepts: Department[];
}) {
  const isEdit = !!department;
  const [form, setForm] = useState({
    name:       department?.name       ?? "",
    parentDept: department?.parentDept ?? "",
    manager:    department?.manager    ?? "",
  });

  const set = (k: keyof typeof form, v: string) => setForm((p) => ({ ...p, [k]: v }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-border rounded-2xl shadow-2xl w-full max-w-lg mx-4 z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-base font-black text-foreground flex items-center gap-2">
            <Network size={18} className="text-red" />
            {isEdit ? "تعديل بيانات الإدارة" : "إضافة إدارة جديدة"}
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
              <Building size={12} /> اسم الإدارة *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="مثال: إدارة التسويق"
              className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-red/50 transition-colors"
            />
          </div>

          {/* Parent Dept */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
              <Network size={12} /> الإدارة العليا (إن وجدت)
            </label>
            <select
              value={form.parentDept}
              onChange={(e) => set("parentDept", e.target.value)}
              className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors"
            >
              <option value="">- إدارة رئيسية -</option>
              {allDepts
                .filter((d) => d.id !== department?.id) // Prevent self-referencing
                .map((d) => (
                  <option key={d.id} value={d.name}>{d.name}</option>
                ))}
            </select>
          </div>

          {/* Manager */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
              <UserSquare2 size={12} /> مدير الإدارة
            </label>
            <select
              value={form.manager}
              onChange={(e) => set("manager", e.target.value)}
              className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors"
            >
              <option value="">غير محدد</option>
              {/* Mock users - normally this would come from a users list */}
              <option value="محمد مكرم">محمد مكرم</option>
              <option value="أحمد البنا">أحمد البنا</option>
              <option value="خالد الفارس">خالد الفارس</option>
            </select>
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-6 border-t border-border">
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl border border-border text-sm font-bold text-muted-foreground hover:bg-bg3 hover:text-foreground transition-all">إلغاء</button>
          <button
            onClick={() => {
              onSave({
                name: form.name,
                parentDept: form.parentDept || null,
                manager: form.manager || null,
              });
              onClose();
            }}
            disabled={!form.name.trim()}
            className="px-5 py-2.5 rounded-xl bg-red text-white text-sm font-bold shadow-md shadow-red/20 hover:bg-red-hot hover:-translate-y-0.5 transition-all flex items-center gap-2 disabled:opacity-50 disabled:pointer-events-none"
          >
            <Check size={16} />
            {isEdit ? "حفظ التعديلات" : "إضافة الإدارة"}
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
          <p className="font-black text-foreground">حذف الإدارة</p>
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
export default function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>(INITIAL_DEPTS);
  const [showAdd, setShowAdd]         = useState(false);
  const [editDept, setEditDept]       = useState<Department | null>(null);
  const [deleteDept, setDeleteDept]   = useState<Department | null>(null);
  const [search, setSearch]           = useState("");
  const [perPage, setPerPage]         = useState(10);

  const filtered = departments.filter(
    (d) =>
      d.name.includes(search) ||
      (d.parentDept && d.parentDept.includes(search)) ||
      (d.manager && d.manager.includes(search))
  );

  const handleAdd  = (data: Omit<Department, "id">) => setDepartments((p) => [...p, { ...data, id: Date.now() }]);
  const handleEdit = (data: Omit<Department, "id">) => {
    if (!editDept) return;
    setDepartments((p) => p.map((d) => (d.id === editDept.id ? { ...data, id: d.id } : d)));
    setEditDept(null);
  };
  const handleDelete = () => {
    if (!deleteDept) return;
    setDepartments((p) => p.filter((d) => d.id !== deleteDept.id));
    setDeleteDept(null);
  };

  return (
    <>
      {showAdd && <DepartmentModal allDepts={departments} onClose={() => setShowAdd(false)} onSave={handleAdd} />}
      {editDept && <DepartmentModal allDepts={departments} department={editDept} onClose={() => setEditDept(null)} onSave={handleEdit} />}
      {deleteDept && <DeleteConfirm name={deleteDept.name} onConfirm={handleDelete} onCancel={() => setDeleteDept(null)} />}

      <div className="space-y-6 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">

        {/* ── Page Header ─────────────────────────────────── */}
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black text-foreground flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-red/10 border border-red/20 flex items-center justify-center">
                  <Network size={20} className="text-red" />
                </span>
                الإدارات والأقسام
              </h1>
              <p className="text-sm text-muted-foreground mt-2 font-medium">
                تنظيم الهيكل الإداري والقطاعات داخل المؤسسة
              </p>
            </div>
            <button
              onClick={() => setShowAdd(true)}
              className="flex items-center gap-2 bg-red text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-red/20 hover:bg-red-hot hover:-translate-y-0.5 transition-all shrink-0"
            >
              <Plus size={16} />
              إضافة إدارة جديدة
            </button>
          </div>
        </div>

        {/* ── Departments Table ────────────────────────────── */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">

          {/* Section title */}
          <div className="px-5 pt-5 pb-0">
            <h2 className="text-sm font-black text-foreground flex items-center gap-2 mb-4">
              <span className="w-2 h-5 bg-red rounded-full" />
              هيكل الإدارات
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
                  placeholder="بحث السريع..."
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
                  <th className="px-5 py-3.5">اسم الإدارة</th>
                  <th className="px-5 py-3.5 text-center">الإدارة العليا (رئيسية)</th>
                  <th className="px-5 py-3.5 text-center">مدير الإدارة</th>
                  <th className="px-5 py-3.5 text-center">العمليات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-5 py-16 text-center text-muted-foreground font-bold">
                      لا توجد إدارات مسجلة.
                    </td>
                  </tr>
                ) : (
                  filtered.slice(0, perPage).map((dept) => (
                    <tr key={dept.id} className="hover:bg-bg3/50 transition-colors group">
                      
                      {/* Name */}
                      <td className="px-5 py-4">
                        <p className="font-bold text-foreground">{dept.name}</p>
                      </td>

                      {/* Parent */}
                      <td className="px-5 py-4 text-center">
                        {dept.parentDept ? (
                          <span className="text-xs font-semibold text-muted-foreground bg-bg3 px-2.5 py-1 rounded-lg border border-border">
                            {dept.parentDept}
                          </span>
                        ) : (
                          <span className="text-xs text-muted-foreground">- رئيسية -</span>
                        )}
                      </td>

                      {/* Manager */}
                      <td className="px-5 py-4 text-center">
                        {dept.manager ? (
                          <span className="text-xs font-semibold text-foreground">
                            {dept.manager}
                          </span>
                        ) : (
                          <span className="text-xs text-muted-foreground">غير محدد</span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => setEditDept(dept)}
                            className="p-1.5 rounded-lg border border-border text-muted-foreground hover:border-red/40 hover:text-red hover:bg-red/5 transition-all"
                            title="تعديل"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            onClick={() => setDeleteDept(dept)}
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
