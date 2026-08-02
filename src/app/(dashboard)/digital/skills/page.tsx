"use client";

import { useState } from "react";
import {
  Brain, Plus, ChevronDown, ChevronUp, Pencil, X, Check,
  Star, Zap, Award, BookOpen, TrendingUp, Users, Search,
  Filter, Download, Printer, BarChart2
} from "lucide-react";

// ── Types ────────────────────────────────────────────────────────────────────
interface HeatmapRow {
  id: number;
  employeeName: string;
  employeeCode: string;
  posScore: number;       // % - شاشة POS الأداء
  targetLevel: string;   // حد المستهدف
  trainers: number;      // قيادة المعيرين
  workshops: number;     // التوضيحات المختزنة
  accountingLimit: number; // القيود المحاسبية %
}

interface SkillAssessment {
  id: number;
  employeeName: string;
  employeeCode: string;
  skill: string;
  score: number;         // out of 100
  proficiency: "beginner" | "intermediate" | "advanced" | "expert";
  assessor: string;
  assessmentDate: string;
}

// ── Mock Data ─────────────────────────────────────────────────────────────────
const HEATMAP_ROWS: HeatmapRow[] = [
  {
    id: 1,
    employeeName: "Abdo Elbanas",
    employeeCode: "ERP-20621",
    posScore: 66,
    targetLevel: "أم معلم",
    trainers: 0,
    workshops: 0,
    accountingLimit: 70,
  },
  {
    id: 2,
    employeeName: "خالد الفارس",
    employeeCode: "ERP-20622",
    posScore: 82,
    targetLevel: "معلم",
    trainers: 1,
    workshops: 2,
    accountingLimit: 85,
  },
  {
    id: 3,
    employeeName: "محمد مكرم",
    employeeCode: "ERP-20623",
    posScore: 95,
    targetLevel: "خبير",
    trainers: 3,
    workshops: 4,
    accountingLimit: 92,
  },
];

const SKILL_ASSESSMENTS: SkillAssessment[] = [
  {
    id: 1,
    employeeName: "Abdo Elbanas",
    employeeCode: "HR-20621",
    skill: "إجراء اليومية الفورية ومراجعة كشف الحساب",
    score: 78,
    proficiency: "advanced",
    assessor: "المدير العام",
    assessmentDate: "2026-06-13",
  },
  {
    id: 2,
    employeeName: "Abdo Elbanas",
    employeeCode: "ERP-20621",
    skill: "استخدام شاشة الكاشير POS وتوليد الفواتير",
    score: 95,
    proficiency: "expert",
    assessor: "المدير العام",
    assessmentDate: "2026-06-15",
  },
  {
    id: 3,
    employeeName: "خالد الفارس",
    employeeCode: "ERP-20622",
    skill: "إدارة المخزون وتسوية الجرد الدوري",
    score: 82,
    proficiency: "advanced",
    assessor: "المدير العام",
    assessmentDate: "2026-06-18",
  },
  {
    id: 4,
    employeeName: "محمد مكرم",
    employeeCode: "ERP-20623",
    skill: "إعداد تقارير الأرباح والخسائر والميزانية",
    score: 96,
    proficiency: "expert",
    assessor: "المدير العام",
    assessmentDate: "2026-06-20",
  },
  {
    id: 5,
    employeeName: "سارة الأحمد",
    employeeCode: "HR-20624",
    skill: "متابعة طلبات الإجازات وسجل الحضور",
    score: 55,
    proficiency: "intermediate",
    assessor: "مدير الموارد البشرية",
    assessmentDate: "2026-06-22",
  },
];

// ── Modal: Add Assessment ─────────────────────────────────────────────────────
function AddAssessmentModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="relative bg-card border border-border rounded-2xl shadow-2xl w-full max-w-lg mx-4 z-10 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-base font-black text-foreground flex items-center gap-2">
            <Brain size={18} className="text-red" />
            تقييم مهارة موظف جديدة
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-bg3 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground">اسم الموظف</label>
              <select className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors">
                <option>Abdo Elbanas</option>
                <option>خالد الفارس</option>
                <option>محمد مكرم</option>
                <option>سارة الأحمد</option>
              </select>
            </div>
            <div className="col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground">المهارة الرقمية / التكنولوجية</label>
              <input
                type="text"
                placeholder="أدخل وصف المهارة..."
                className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-red/50 transition-colors"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground">الدرجة (من 100)</label>
              <input
                type="number"
                min={0} max={100}
                placeholder="مثال: 85"
                className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-red/50 transition-colors"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground">مستوى الكفاءة</label>
              <select className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors">
                <option value="beginner">مبتدئ (Beginner)</option>
                <option value="intermediate">متوسط (Intermediate)</option>
                <option value="advanced">متقدم (Advanced)</option>
                <option value="expert">خبير (Expert)</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground">المقيّم</label>
              <input
                type="text"
                placeholder="اسم المقيّم"
                defaultValue="المدير العام"
                className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-red/50 transition-colors"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground">تاريخ التقييم</label>
              <input
                type="date"
                defaultValue="2026-06-30"
                className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors"
              />
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 p-6 border-t border-border">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-border text-sm font-bold text-muted-foreground hover:bg-bg3 hover:text-foreground transition-all"
          >
            إلغاء
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-red text-white text-sm font-bold shadow-md shadow-red/20 hover:bg-red-hot hover:-translate-y-0.5 transition-all flex items-center gap-2"
          >
            <Check size={16} />
            حفظ التقييم
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Helper: Proficiency Badge ─────────────────────────────────────────────────
function ProficiencyBadge({ level }: { level: SkillAssessment["proficiency"] }) {
  const map = {
    beginner:     { label: "مبتدئ",  en: "Beginner",     cls: "bg-gray-500/10 text-gray-400 border-gray-500/20" },
    intermediate: { label: "متوسط",  en: "Intermediate", cls: "bg-amber-500/10 text-amber-500 border-amber-500/20" },
    advanced:     { label: "متقدم",  en: "Advanced",     cls: "bg-red/10 text-red border-red/20" },
    expert:       { label: "خبير",   en: "Expert",       cls: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" },
  };
  const s = map[level];
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black border ${s.cls}`}>
      <span className="font-medium opacity-70">[{s.en}]</span> {s.label}
    </span>
  );
}

// ── Helper: Score Bar ─────────────────────────────────────────────────────────
function ScoreBar({ score }: { score: number }) {
  const color =
    score >= 90 ? "#10B981" :
    score >= 70 ? "#C2102A" :
    score >= 50 ? "#F59E0B" : "#6B7280";

  return (
    <div className="flex items-center gap-3 min-w-[140px]">
      <div className="flex-1 h-2 bg-bg3 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${score}%`, backgroundColor: color, boxShadow: `0 0 6px ${color}60` }}
        />
      </div>
      <span className="text-xs font-black text-foreground w-[52px] shrink-0">{score} / 100</span>
    </div>
  );
}

// ── Helper: HeatScore Cell ────────────────────────────────────────────────────
function HeatCell({ value, max = 100 }: { value: number; max?: number }) {
  const pct = (value / max) * 100;
  const bg =
    pct >= 90 ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/20" :
    pct >= 70 ? "bg-red/15 text-red border-red/20" :
    pct >= 50 ? "bg-amber-500/15 text-amber-400 border-amber-500/20" :
                "bg-gray-500/10 text-gray-400 border-gray-500/20";
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-black border ${bg}`}>
      {value}%
    </span>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function DigitalSkillsPage() {
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const totalEmployees = new Set(SKILL_ASSESSMENTS.map(a => a.employeeCode)).size;
  const avgScore = Math.round(
    SKILL_ASSESSMENTS.reduce((sum, a) => sum + a.score, 0) / SKILL_ASSESSMENTS.length
  );
  const expertCount = SKILL_ASSESSMENTS.filter(a => a.proficiency === "expert").length;
  const atRiskCount = SKILL_ASSESSMENTS.filter(a => a.score < 60).length;

  const filteredAssessments = SKILL_ASSESSMENTS.filter(a =>
    a.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.skill.includes(searchQuery) ||
    a.employeeCode.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {showModal && <AddAssessmentModal onClose={() => setShowModal(false)} />}

      <div className="space-y-6 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">

        {/* ── Page Header ────────────────────────────────────── */}
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black text-foreground flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-red/10 border border-red/20 flex items-center justify-center">
                  <Brain size={20} className="text-red" />
                </span>
                المهارات الرقمية ومستوى التمكين واعتماد النظام
              </h1>
              <p className="text-sm text-muted-foreground mt-2 font-medium leading-relaxed max-w-2xl">
                مسطوحة خارطية واعتمادية الأداء{" "}
                <span className="text-red font-bold">(Skills Heatmap)</span>
                {" "}توضح مستوى الكفاءة الفعلي والفجوات التي تحتاج علاجاً ضمن منظومة{" "}
                <span className="text-red font-bold">ERP</span> الحديثة.
              </p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 bg-red text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-red/20 hover:bg-red-hot hover:-translate-y-0.5 transition-all shrink-0"
            >
              <Plus size={16} />
              تقييم مهارة موظف
            </button>
          </div>
        </div>

        {/* ── Summary KPI Cards ──────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: Users,    color: "text-red",          bg: "bg-red/10",          label: "إجمالي الموظفين المقيّمين", value: totalEmployees, sub: "موظف في الخريطة الرقمية" },
            { icon: BarChart2, color: "text-amber-500",   bg: "bg-amber-500/10",    label: "متوسط درجة الكفاءة",        value: `${avgScore}%`, sub: "من أصل 100 درجة" },
            { icon: Award,    color: "text-emerald-500",  bg: "bg-emerald-500/10",  label: "خبراء النظام (Expert)",     value: expertCount,    sub: "موظف وصل مستوى الخبرة" },
            { icon: Zap,      color: "text-red",          bg: "bg-red/10",          label: "مهارات تحتاج تدخل فوري",   value: atRiskCount,    sub: "مهارة دون 60% تحتاج تدريب" },
          ].map(({ icon: Icon, color, bg, label, value, sub }, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-2xl p-5 hover:-translate-y-1 hover:shadow-xl hover:shadow-red/5 transition-all duration-300 group"
            >
              <div className="flex justify-between items-start">
                <div className={`p-3 rounded-xl ${bg} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={22} className={color} />
                </div>
                <div className="text-left rtl:text-right">
                  <p className="text-xs font-bold text-muted-foreground">{label}</p>
                  <p className="text-3xl font-black text-foreground mt-1">{value}</p>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-border">
                <span className="text-xs font-bold text-muted-foreground">{sub}</span>
              </div>
            </div>
          ))}
        </div>

        {/* ── Skills Heatmap Table ───────────────────────────── */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-5 border-b border-border">
            <h2 className="text-sm font-black text-foreground flex items-center gap-2">
              <span className="w-2 h-5 bg-red rounded-full" />
              مسطوحة خارطية واعتمادية الأداء (Digital Skills Heatmap)
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left rtl:text-right">
              <thead className="bg-bg3 text-muted-foreground font-black border-b border-border text-xs">
                <tr>
                  <th className="px-5 py-4">التوصيف والأدوار</th>
                  <th className="px-5 py-4 text-center">شاشة POS الأداء</th>
                  <th className="px-5 py-4 text-center">حد المستهدف</th>
                  <th className="px-5 py-4 text-center">قيادة المعيّرين</th>
                  <th className="px-5 py-4 text-center">التوضيحات المختزنة</th>
                  <th className="px-5 py-4 text-center">القيود المحاسبية</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {HEATMAP_ROWS.map((row) => (
                  <tr key={row.id} className="hover:bg-bg3/50 transition-colors group">
                    <td className="px-5 py-4">
                      <p className="font-bold text-foreground">{row.employeeName}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{row.employeeCode}</p>
                    </td>
                    <td className="px-5 py-4 text-center">
                      <HeatCell value={row.posScore} />
                    </td>
                    <td className="px-5 py-4 text-center">
                      <span className="text-xs font-semibold text-muted-foreground bg-bg3 px-2.5 py-1 rounded-lg border border-border">
                        {row.targetLevel}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-center">
                      {row.trainers > 0 ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-500">
                          <Check size={12} /> {row.trainers}
                        </span>
                      ) : (
                        <span className="text-xs text-muted-foreground">أم معلم</span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-center">
                      {row.workshops > 0 ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-500">
                          <Check size={12} /> {row.workshops}
                        </span>
                      ) : (
                        <span className="text-xs text-muted-foreground">أم معلم</span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-center">
                      <HeatCell value={row.accountingLimit} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Legend */}
          <div className="px-5 py-3 border-t border-border bg-bg3/30 flex flex-wrap items-center gap-6">
            <span className="text-[11px] font-black text-muted-foreground">مفتاح الخريطة:</span>
            {[
              { color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20", label: "ممتاز (≥ 90%)" },
              { color: "bg-red/15 text-red border-red/20",                         label: "جيد (70–89%)" },
              { color: "bg-amber-500/15 text-amber-400 border-amber-500/20",        label: "مقبول (50–69%)" },
              { color: "bg-gray-500/10 text-gray-400 border-gray-500/20",           label: "ضعيف (< 50%)" },
            ].map(({ color, label }) => (
              <div key={label} className="flex items-center gap-2">
                <span className={`w-5 h-4 rounded border text-[9px] flex items-center justify-center font-black ${color}`}>%</span>
                <span className="text-[11px] text-muted-foreground font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Individual Assessments Table ───────────────────── */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          {/* Table Header */}
          <div className="p-5 border-b border-border flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <h2 className="text-sm font-black text-foreground flex items-center gap-2">
              <span className="w-2 h-5 bg-emerald-500 rounded-full" />
              جدول تقييمات مهارات الموظفين الفردية
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              {/* Search */}
              <div className="flex items-center gap-2 bg-bg3 border border-border rounded-xl px-3 py-2 focus-within:border-red/50 transition-colors">
                <Search size={14} className="text-muted-foreground shrink-0" />
                <input
                  type="text"
                  placeholder="بحث عن موظف أو مهارة..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent text-xs font-medium text-foreground placeholder:text-muted-foreground focus:outline-none w-44"
                />
              </div>
              {/* Export buttons */}
              <div className="flex gap-2">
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
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left rtl:text-right">
              <thead className="bg-bg3 text-muted-foreground font-black border-b border-border text-xs">
                <tr>
                  <th className="px-5 py-4">الموظف</th>
                  <th className="px-5 py-4">المهارة الرقمية / التكنولوجية</th>
                  <th className="px-5 py-4">مستوى (PROFICIENCY)</th>
                  <th className="px-5 py-4 text-center">المعلم</th>
                  <th className="px-5 py-4 text-center">تاريخ التقييم</th>
                  <th className="px-5 py-4 text-center">تحديث التقييم</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredAssessments.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-12 text-center text-muted-foreground text-sm font-bold">
                      لا توجد نتائج مطابقة للبحث.
                    </td>
                  </tr>
                ) : (
                  filteredAssessments.map((assessment) => (
                    <tr key={assessment.id} className="hover:bg-bg3/50 transition-colors group">
                      {/* Employee */}
                      <td className="px-5 py-4">
                        <p className="font-bold text-foreground">{assessment.employeeName}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{assessment.employeeCode}</p>
                      </td>
                      {/* Skill */}
                      <td className="px-5 py-4 max-w-[260px]">
                        <p className="font-semibold text-foreground text-sm leading-snug">{assessment.skill}</p>
                      </td>
                      {/* Score + Proficiency */}
                      <td className="px-5 py-4">
                        <div className="space-y-2">
                          <ProficiencyBadge level={assessment.proficiency} />
                          <ScoreBar score={assessment.score} />
                        </div>
                      </td>
                      {/* Assessor */}
                      <td className="px-5 py-4 text-center">
                        <span className="text-xs font-semibold text-muted-foreground bg-bg3 px-2.5 py-1 rounded-lg border border-border whitespace-nowrap">
                          {assessment.assessor}
                        </span>
                      </td>
                      {/* Date */}
                      <td className="px-5 py-4 text-center">
                        <span className="text-xs font-medium text-muted-foreground">{assessment.assessmentDate}</span>
                      </td>
                      {/* Edit */}
                      <td className="px-5 py-4 text-center">
                        <button
                          onClick={() => setEditingId(editingId === assessment.id ? null : assessment.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red/30 text-xs font-bold text-red hover:bg-red/10 transition-colors"
                        >
                          <Pencil size={12} />
                          تعديل التقييم
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 border-t border-border flex flex-wrap justify-between items-center gap-3 text-xs font-bold text-muted-foreground bg-bg3/30">
            <span>عرض من 1 إلى {filteredAssessments.length} من أصل {SKILL_ASSESSMENTS.length} سجل</span>
            <div className="flex gap-1">
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 disabled:opacity-50">الأول</button>
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 disabled:opacity-50">السابق</button>
              <button className="px-3 py-1.5 rounded-lg bg-red text-white shadow-sm">1</button>
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3">التالي</button>
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3">الأخير</button>
            </div>
          </div>
        </div>

        {/* ── Skills Gap Analysis Banner ─────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: BookOpen, color: "text-red", bg: "bg-red/10", border: "border-red/20",
              title: "مهارات تحتاج تدريب",
              items: ["استخدام شاشة التقارير المالية المتقدمة", "إعداد ميزان المراجعة التفصيلي"],
            },
            {
              icon: TrendingUp, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20",
              title: "مهارات في طور التطوير",
              items: ["إدارة قوائم المشتريات الآلية", "ربط العمليات مع نظام المخزون"],
            },
            {
              icon: Star, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20",
              title: "مهارات ممتازة مكتسبة",
              items: ["استخدام POS وتوليد الفواتير", "إجراء اليومية ومراجعة الحسابات"],
            },
          ].map(({ icon: Icon, color, bg, border, title, items }) => (
            <div key={title} className={`bg-card border ${border} rounded-2xl p-5 space-y-4 hover:shadow-lg transition-all duration-300`}>
              <div className={`flex items-center gap-3`}>
                <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center`}>
                  <Icon size={18} className={color} />
                </div>
                <p className={`text-sm font-black ${color}`}>{title}</p>
              </div>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs font-medium text-muted-foreground">
                    <span className={`w-1.5 h-1.5 rounded-full ${bg} border ${border} mt-1.5 shrink-0`} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </>
  );
}
