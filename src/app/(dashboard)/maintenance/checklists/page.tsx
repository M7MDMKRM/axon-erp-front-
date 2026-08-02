"use client";

import { useState } from "react";
import {
  ClipboardList, Plus, Trash2, Edit, CheckSquare,
  ChevronDown, ChevronUp, X, Check,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface ChecklistItem {
  id: number;
  text: string;
}

interface ChecklistCategory {
  id: number;
  name: string;
  description: string;
  items: ChecklistItem[];
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const INITIAL_CATEGORIES: ChecklistCategory[] = [
  {
    id: 1,
    name: "فحص أجهزة الكمبيوتر",
    description: "قائمة فحص شاملة لأجهزة الكمبيوتر المكتبية والمحمولة عند الاستلام والتسليم",
    items: [
      { id: 1, text: "فحص شاشة العرض والبكسلات الميتة" },
      { id: 2, text: "اختبار لوحة المفاتيح وجميع الأزرار" },
      { id: 3, text: "فحص منافذ USB وHDMI وبطاقة الشبكة" },
      { id: 4, text: "تشغيل أداة فحص القرص الصلب (SMART)" },
      { id: 5, text: "قياس درجة حرارة المعالج وبطاقة الرسوميات" },
    ],
  },
  {
    id: 2,
    name: "فحص أجهزة الطباعة",
    description: "إجراءات التحقق من طابعات الليزر والنفاثة وأجهزة النسخ الكبيرة",
    items: [
      { id: 1, text: "طباعة صفحة اختبار وفحص جودة الطباعة" },
      { id: 2, text: "التحقق من مستوى الحبر أو مسحوق الحبر" },
      { id: 3, text: "فحص بكرات التغذية والورق" },
      { id: 4, text: "تنظيف رأس الطباعة والأسطوانات الداخلية" },
    ],
  },
  {
    id: 3,
    name: "فحص أجهزة الشبكات",
    description: "قائمة فحص لسويتشات وراوترات ونقاط الوصول اللاسلكية",
    items: [
      { id: 1, text: "فحص منافذ إيثرنت والمؤشرات الضوئية" },
      { id: 2, text: "الاتصال بالجهاز والتحقق من الإعدادات" },
      { id: 3, text: "اختبار سرعة نقل البيانات على كل منفذ" },
    ],
  },
];

// ─── Checklist Card ───────────────────────────────────────────────────────────
function CategoryCard({
  cat,
  onDelete,
  onEdit,
}: {
  cat: ChecklistCategory;
  onDelete: (id: number) => void;
  onEdit: (cat: ChecklistCategory) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden group hover:border-primary/30 transition-all duration-200">
      {/* Card Header */}
      <div className="p-4 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
            <ClipboardList size={18} className="text-primary" />
          </div>
          <div className="min-w-0">
            <p className="font-black text-foreground text-sm">{cat.name}</p>
            <p className="text-xs text-muted-foreground font-semibold mt-0.5 line-clamp-2">
              {cat.description}
            </p>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                <CheckSquare size={9} /> {cat.items.length} عنصر
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => onEdit(cat)}
            className="w-7 h-7 rounded-lg bg-bg3 hover:bg-amber-500/10 hover:text-amber-500 flex items-center justify-center transition-colors text-muted-foreground"
            title="تعديل"
          >
            <Edit size={13} />
          </button>
          <button
            onClick={() => onDelete(cat.id)}
            className="w-7 h-7 rounded-lg bg-bg3 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-colors text-muted-foreground"
            title="حذف"
          >
            <Trash2 size={13} />
          </button>
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-7 h-7 rounded-lg bg-bg3 hover:bg-bg3 flex items-center justify-center transition-colors text-muted-foreground"
          >
            {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </button>
        </div>
      </div>

      {/* Expandable Items */}
      <div
        className={`overflow-hidden transition-all duration-300 ${
          expanded ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="border-t border-border px-4 py-3 space-y-2 bg-bg3/20">
          {cat.items.map((item, idx) => (
            <div
              key={item.id}
              className="flex items-center gap-2.5 text-xs font-semibold text-muted-foreground"
            >
              <span className="w-5 h-5 rounded-md border border-border bg-card flex items-center justify-center text-[10px] font-black text-muted-foreground shrink-0">
                {idx + 1}
              </span>
              <span className="flex-1">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ChecklistsPage() {
  const [categories, setCategories] = useState<ChecklistCategory[]>(INITIAL_CATEGORIES);
  const [formName, setFormName]     = useState("");
  const [formDesc, setFormDesc]     = useState("");
  const [editingId, setEditingId]   = useState<number | null>(null);
  const [saved, setSaved]           = useState(false);

  /* ── Handlers ── */
  const handleSave = () => {
    if (!formName.trim()) return;
    if (editingId !== null) {
      setCategories(prev =>
        prev.map(c =>
          c.id === editingId ? { ...c, name: formName, description: formDesc } : c
        )
      );
      setEditingId(null);
    } else {
      setCategories(prev => [
        ...prev,
        { id: Date.now(), name: formName, description: formDesc, items: [] },
      ]);
    }
    setFormName("");
    setFormDesc("");
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleDelete = (id: number) => {
    setCategories(prev => prev.filter(c => c.id !== id));
  };

  const handleEdit = (cat: ChecklistCategory) => {
    setEditingId(cat.id);
    setFormName(cat.name);
    setFormDesc(cat.description);
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormName("");
    setFormDesc("");
  };

  return (
    <div
      className="space-y-5 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500"
      dir="rtl"
    >
      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
        <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
          <ClipboardList size={22} className="text-primary" />
          قوائم فحص الأجهزة والتحقق{" "}
          <span className="text-muted-foreground font-bold text-lg">(Checklists)</span>
        </h1>
        <p className="text-sm text-muted-foreground mt-1 font-medium">
          بناء وإدارة وتنظيم قوائم المراجعة التي يتبعها الفنيون أثناء أعمال الصيانة والفحص
        </p>
      </div>

      {/* ── Main Content ────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 items-start">

        {/* ── Left: List ── */}
        <div className="lg:col-span-3 space-y-3">
          {categories.length === 0 ? (
            <div className="bg-card border border-border rounded-2xl p-16 flex flex-col items-center gap-4 text-muted-foreground">
              <div className="w-20 h-20 rounded-2xl bg-bg3 flex items-center justify-center">
                <ClipboardList size={36} className="opacity-30" />
              </div>
              <p className="text-base font-black">لا توجد قوائم فحص مسجلة</p>
              <p className="text-sm font-semibold text-center max-w-xs">
                قم بإضافة وإدارة قوائم الفحص في مجال الفائمة الأدناه
              </p>
            </div>
          ) : (
            categories.map(cat => (
              <CategoryCard
                key={cat.id}
                cat={cat}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            ))
          )}
        </div>

        {/* ── Right: Form ── */}
        <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-5 shadow-sm space-y-4 sticky top-4">
          <h2 className="font-black text-foreground flex items-center gap-2 border-b border-border pb-3">
            <Plus size={16} className="text-primary" />
            {editingId !== null ? "تعديل تصنيف القائمة" : "إضافة تصنيف قائمة تحقق جديد"}
          </h2>

          {/* Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-black text-muted-foreground uppercase tracking-wide">
              اسم التصنيف <span className="text-primary">*</span>
            </label>
            <input
              type="text"
              value={formName}
              onChange={e => setFormName(e.target.value)}
              placeholder="مثل: فحص، تأهيل، قياسي..."
              className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/50 transition-shadow"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-black text-muted-foreground uppercase tracking-wide">
              الوصف
            </label>
            <textarea
              value={formDesc}
              onChange={e => setFormDesc(e.target.value)}
              placeholder="وصف التصنيف والغرض منه..."
              rows={4}
              className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/50 resize-none transition-shadow"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-2 pt-1">
            {editingId !== null && (
              <button
                onClick={handleCancel}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-border text-sm font-bold text-muted-foreground hover:bg-bg3 transition-colors"
              >
                <X size={14} /> إلغاء
              </button>
            )}
            <button
              onClick={handleSave}
              disabled={!formName.trim()}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all shadow-md ${
                saved
                  ? "bg-emerald-500 text-white shadow-emerald-500/25"
                  : "bg-primary hover:bg-red-700 text-white shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              }`}
            >
              {saved ? (
                <><Check size={15} /> تم الحفظ</>
              ) : (
                <><ClipboardList size={15} /> {editingId !== null ? "حفظ التعديلات" : "حفظ التصنيف"}</>
              )}
            </button>
          </div>

          {/* Count info */}
          {categories.length > 0 && (
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground font-semibold text-center">
                إجمالي التصنيفات المسجلة:{" "}
                <span className="font-black text-primary">{categories.length}</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
