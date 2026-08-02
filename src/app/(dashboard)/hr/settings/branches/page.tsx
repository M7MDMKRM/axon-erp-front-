"use client";

import { useState } from "react";
import {
  Building2, Plus, Pencil, Trash2, X, Check,
  Copy, Download, Printer, Search, ChevronDown,
  MapPin, Phone, Mail, Hash, DollarSign, Globe
} from "lucide-react";

// ── Types ────────────────────────────────────────────────────────────────────
interface Branch {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  taxNumber: string;
  currency: string;
  isActive: boolean;
}

// ── Mock Data ─────────────────────────────────────────────────────────────────
const INITIAL_BRANCHES: Branch[] = [
  {
    id: 1,
    name: "فرع التجربة",
    phone: "01XXXXXXX12",
    email: "giga@company.com",
    address: "العريد - مصر",
    taxNumber: "RRF-654-321",
    currency: "ج.م",
    isActive: true,
  },
  {
    id: 2,
    name: "الفرع الرئيسي دولة",
    phone: "01000000001",
    email: "main@company.com",
    address: "القاهرة - مصر",
    taxNumber: "123-456-789",
    currency: "ج.م",
    isActive: true,
  },
];

// ── Modal ─────────────────────────────────────────────────────────────────────
function BranchModal({
  branch,
  onClose,
  onSave,
}: {
  branch?: Branch;
  onClose: () => void;
  onSave: (data: Omit<Branch, "id">) => void;
}) {
  const isEdit = !!branch;
  const [form, setForm] = useState({
    name:      branch?.name      ?? "",
    phone:     branch?.phone     ?? "",
    email:     branch?.email     ?? "",
    address:   branch?.address   ?? "",
    taxNumber: branch?.taxNumber ?? "",
    currency:  branch?.currency  ?? "ج.م",
    isActive:  branch?.isActive  ?? true,
  });

  const handleChange = (key: keyof typeof form, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-border rounded-2xl shadow-2xl w-full max-w-lg mx-4 z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-base font-black text-foreground flex items-center gap-2">
            <Building2 size={18} className="text-red" />
            {isEdit ? "تعديل بيانات الفرع" : "إضافة فرع جديد"}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-bg3 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {/* Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
              <Building2 size={12} /> اسم الفرع *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="مثال: الفرع الرئيسي - القاهرة"
              className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-red/50 transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Phone */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                <Phone size={12} /> رقم الهاتف
              </label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="01XXXXXXXXX"
                className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-red/50 transition-colors"
              />
            </div>
            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                <Mail size={12} /> البريد الإلكتروني
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="branch@company.com"
                className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-red/50 transition-colors"
              />
            </div>
          </div>

          {/* Address */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
              <MapPin size={12} /> العنوان
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => handleChange("address", e.target.value)}
              placeholder="المدينة - البلد"
              className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-red/50 transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Tax Number */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                <Hash size={12} /> الرقم الضريبي
              </label>
              <input
                type="text"
                value={form.taxNumber}
                onChange={(e) => handleChange("taxNumber", e.target.value)}
                placeholder="XXX-XXX-XXX"
                className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-red/50 transition-colors"
              />
            </div>
            {/* Currency */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                <DollarSign size={12} /> العملة
              </label>
              <select
                value={form.currency}
                onChange={(e) => handleChange("currency", e.target.value)}
                className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors"
              >
                <option value="ج.م">ج.م - جنيه مصري</option>
                <option value="ر.س">ر.س - ريال سعودي</option>
                <option value="د.إ">د.إ - درهم إماراتي</option>
                <option value="USD">USD - دولار أمريكي</option>
                <option value="EUR">EUR - يورو</option>
              </select>
            </div>
          </div>

          {/* Status */}
          <div className="flex items-center justify-between bg-bg3 border border-border rounded-xl px-4 py-3">
            <span className="text-sm font-bold text-foreground">حالة الفرع</span>
            <button
              onClick={() => handleChange("isActive", !form.isActive)}
              className={`relative w-11 h-6 rounded-full transition-all duration-300 ${
                form.isActive ? "bg-red shadow-md shadow-red/30" : "bg-border"
              }`}
            >
              <span
                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300 ${
                  form.isActive ? "right-0.5" : "left-0.5"
                }`}
              />
            </button>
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
            onClick={() => { onSave(form); onClose(); }}
            className="px-5 py-2.5 rounded-xl bg-red text-white text-sm font-bold shadow-md shadow-red/20 hover:bg-red-hot hover:-translate-y-0.5 transition-all flex items-center gap-2"
          >
            <Check size={16} />
            {isEdit ? "حفظ التعديلات" : "إضافة الفرع"}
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
          <p className="font-black text-foreground">حذف الفرع</p>
          <p className="text-sm text-muted-foreground mt-1">
            هل أنت متأكد من حذف <span className="font-bold text-foreground">"{name}"</span>؟
            <br />لا يمكن التراجع عن هذا الإجراء.
          </p>
        </div>
        <div className="flex gap-3 justify-center">
          <button
            onClick={onCancel}
            className="px-5 py-2.5 rounded-xl border border-border text-sm font-bold text-muted-foreground hover:bg-bg3 transition-all"
          >
            إلغاء
          </button>
          <button
            onClick={onConfirm}
            className="px-5 py-2.5 rounded-xl bg-red text-white text-sm font-bold shadow-md shadow-red/20 hover:bg-red-hot transition-all"
          >
            نعم، احذف
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function BranchesPage() {
  const [branches, setBranches]       = useState<Branch[]>(INITIAL_BRANCHES);
  const [showAdd, setShowAdd]         = useState(false);
  const [editBranch, setEditBranch]   = useState<Branch | null>(null);
  const [deleteBranch, setDeleteBranch] = useState<Branch | null>(null);
  const [search, setSearch]           = useState("");
  const [perPage, setPerPage]         = useState(10);

  const filtered = branches.filter(
    (b) =>
      b.name.includes(search) ||
      b.email.toLowerCase().includes(search.toLowerCase()) ||
      b.address.includes(search) ||
      b.taxNumber.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (data: Omit<Branch, "id">) => {
    setBranches((prev) => [...prev, { ...data, id: Date.now() }]);
  };

  const handleEdit = (data: Omit<Branch, "id">) => {
    if (!editBranch) return;
    setBranches((prev) =>
      prev.map((b) => (b.id === editBranch.id ? { ...data, id: editBranch.id } : b))
    );
    setEditBranch(null);
  };

  const handleDelete = () => {
    if (!deleteBranch) return;
    setBranches((prev) => prev.filter((b) => b.id !== deleteBranch.id));
    setDeleteBranch(null);
  };

  return (
    <>
      {showAdd && (
        <BranchModal onClose={() => setShowAdd(false)} onSave={handleAdd} />
      )}
      {editBranch && (
        <BranchModal
          branch={editBranch}
          onClose={() => setEditBranch(null)}
          onSave={handleEdit}
        />
      )}
      {deleteBranch && (
        <DeleteConfirm
          name={deleteBranch.name}
          onConfirm={handleDelete}
          onCancel={() => setDeleteBranch(null)}
        />
      )}

      <div className="space-y-6 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">

        {/* ── Page Header ─────────────────────────────────── */}
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black text-foreground flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-red/10 border border-red/20 flex items-center justify-center">
                  <Building2 size={20} className="text-red" />
                </span>
                الشركات والفروع
              </h1>
              <p className="text-sm text-muted-foreground mt-2 font-medium">
                إدارة فروع الشركة المؤسسية المسجلة في النظام
              </p>
            </div>
            <button
              onClick={() => setShowAdd(true)}
              className="flex items-center gap-2 bg-red text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-red/20 hover:bg-red-hot hover:-translate-y-0.5 transition-all shrink-0"
            >
              <Plus size={16} />
              إضافة فرع جديد
            </button>
          </div>
        </div>

        {/* ── Branches Table ───────────────────────────────── */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">

          {/* Section title */}
          <div className="px-5 pt-5 pb-0">
            <h2 className="text-sm font-black text-foreground flex items-center gap-2 mb-4">
              <span className="w-2 h-5 bg-red rounded-full" />
              قائمة فروع الشركة
            </h2>
          </div>

          {/* Toolbar */}
          <div className="px-5 pb-4 flex flex-wrap items-center justify-between gap-3 border-b border-border">
            {/* Export buttons */}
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

            {/* Search + per-page */}
            <div className="flex items-center gap-3">
              {/* Per page */}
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

              {/* Search */}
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
                  <th className="px-5 py-3.5">الاسم</th>
                  <th className="px-5 py-3.5">أيقونة</th>
                  <th className="px-5 py-3.5">البريد الإلكتروني</th>
                  <th className="px-5 py-3.5">العنوان</th>
                  <th className="px-5 py-3.5">الرقم الضريبي</th>
                  <th className="px-5 py-3.5 text-center">العملة</th>
                  <th className="px-5 py-3.5 text-center">الخصائص</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-16 text-center text-muted-foreground font-bold">
                      لا توجد فروع مسجلة. أضف فرعاً جديداً للبدء.
                    </td>
                  </tr>
                ) : (
                  filtered.slice(0, perPage).map((branch) => (
                    <tr key={branch.id} className="hover:bg-bg3/50 transition-colors group">
                      {/* Name */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-red/10 border border-red/20 flex items-center justify-center shrink-0 group-hover:bg-red/15 transition-colors">
                            <Building2 size={16} className="text-red" />
                          </div>
                          <div>
                            <p className="font-bold text-foreground">{branch.name}</p>
                          </div>
                        </div>
                      </td>

                      {/* Phone (أيقونة column) */}
                      <td className="px-5 py-4">
                        <span className="text-xs font-medium text-muted-foreground">{branch.phone}</span>
                      </td>

                      {/* Email */}
                      <td className="px-5 py-4">
                        <span className="text-xs font-medium text-foreground">{branch.email}</span>
                      </td>

                      {/* Address */}
                      <td className="px-5 py-4">
                        <span className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                          <MapPin size={11} className="text-muted-foreground shrink-0" />
                          {branch.address}
                        </span>
                      </td>

                      {/* Tax Number */}
                      <td className="px-5 py-4">
                        <span className="text-xs font-mono font-semibold text-muted-foreground bg-bg3 px-2 py-0.5 rounded border border-border">
                          {branch.taxNumber}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-5 py-4 text-center">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-black border ${
                          branch.isActive
                            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                            : "bg-gray-500/10 text-gray-400 border-gray-500/20"
                        }`}>
                          {branch.isActive ? "نشط" : "معطل"}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => setEditBranch(branch)}
                            className="p-1.5 rounded-lg border border-border text-muted-foreground hover:border-red/40 hover:text-red hover:bg-red/5 transition-all"
                            title="تعديل"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            onClick={() => setDeleteBranch(branch)}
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
            <span>
              عرض من 1 إلى {Math.min(filtered.length, perPage)} من أصل {filtered.length} سجل
            </span>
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
