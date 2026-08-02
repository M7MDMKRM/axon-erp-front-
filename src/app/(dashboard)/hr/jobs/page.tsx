"use client";

import { useState, type ReactNode } from "react";
import {
  Briefcase,
  Plus,
  Copy,
  FileSpreadsheet,
  FileText,
  Printer,
  Edit,
  Trash2,
  ChevronDown,
  Eye,
  X,
  CheckCircle,
  XCircle,
  Clock,
  PauseCircle,
  Building2,
  GraduationCap,
  Users,
  MapPin,
  DollarSign,
  CalendarDays,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type JobStatus = "نشط" | "متوقف مؤقتاً" | "مغلق" | "مسودة";
type JobType = "دوام كامل" | "دوام جزئي" | "عقد مؤقت" | "عن بُعد";

interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: JobType;
  minExperience: number;
  education: string;
  salaryMin: number;
  salaryMax: number;
  applicants: number;
  postedAt: string;
  deadline: string;
  status: JobStatus;
  description: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const JOBS: Job[] = [
  {
    id: "JOB-2026-001",
    title: "مطور ويب Full Stack",
    department: "تقنية المعلومات",
    location: "القاهرة - الفرع الرئيسي",
    type: "دوام كامل",
    minExperience: 3,
    education: "بكالوريوس علوم حاسب أو ما يعادله",
    salaryMin: 8000,
    salaryMax: 14000,
    applicants: 12,
    postedAt: "2026-06-15",
    deadline: "2026-07-15",
    status: "نشط",
    description: "نبحث عن مطور ويب متكامل خبرة في React و .NET",
  },
  {
    id: "JOB-2026-002",
    title: "محاسب أول",
    department: "إدارة المبيعات",
    location: "القاهرة - الفرع الرئيسي",
    type: "دوام كامل",
    minExperience: 5,
    education: "بكالوريوس محاسبة",
    salaryMin: 7000,
    salaryMax: 11000,
    applicants: 8,
    postedAt: "2026-06-10",
    deadline: "2026-07-10",
    status: "نشط",
    description: "مطلوب محاسب أول خبرة في ERP والأنظمة المالية",
  },
  {
    id: "JOB-2026-003",
    title: "مهندس مبيعات",
    department: "إدارة المبيعات",
    location: "الجيزة - فرع الجيزة",
    type: "دوام كامل",
    minExperience: 2,
    education: "بكالوريوس هندسة أو تجارة",
    salaryMin: 5000,
    salaryMax: 9000,
    applicants: 5,
    postedAt: "2026-06-20",
    deadline: "2026-07-20",
    status: "نشط",
    description: "وظيفة مهندس مبيعات لمنطقة الجيزة والأهرام",
  },
  {
    id: "JOB-2026-004",
    title: "أخصائي موارد بشرية",
    department: "الموارد البشرية",
    location: "القاهرة - الفرع الرئيسي",
    type: "دوام كامل",
    minExperience: 3,
    education: "بكالوريوس إدارة أعمال أو علم نفس",
    salaryMin: 6000,
    salaryMax: 10000,
    applicants: 3,
    postedAt: "2026-06-25",
    deadline: "2026-07-25",
    status: "مسودة",
    description: "أخصائي HR لإدارة التوظيف والتدريب",
  },
  {
    id: "JOB-2026-005",
    title: "مصمم جرافيك",
    department: "التسويق",
    location: "عن بُعد",
    type: "عن بُعد",
    minExperience: 2,
    education: "بكالوريوس فنون تطبيقية أو ما يعادله",
    salaryMin: 4000,
    salaryMax: 7000,
    applicants: 18,
    postedAt: "2026-06-01",
    deadline: "2026-06-30",
    status: "مغلق",
    description: "مصمم جرافيك خبرة في Figma و Adobe Suite",
  },
];

// ─── Status Config ─────────────────────────────────────────────────────────────
const statusConfig: Record<
  JobStatus,
  { label: string; className: string; dot: string; icon: ReactNode }
> = {
  نشط: {
    label: "نشط (مستمر استقبال الطلبات)",
    className: "bg-emerald-500/10 border border-emerald-500/20 text-emerald-500",
    dot: "bg-emerald-500",
    icon: <CheckCircle size={11} />,
  },
  "متوقف مؤقتاً": {
    label: "متوقف مؤقتاً",
    className: "bg-amber-500/10 border border-amber-500/20 text-amber-500",
    dot: "bg-amber-500",
    icon: <PauseCircle size={11} />,
  },
  مغلق: {
    label: "مغلق",
    className: "bg-red-500/10 border border-red-500/20 text-red-500",
    dot: "bg-red-500",
    icon: <XCircle size={11} />,
  },
  مسودة: {
    label: "مسودة",
    className: "bg-blue-500/10 border border-blue-500/20 text-blue-400",
    dot: "bg-blue-400",
    icon: <Clock size={11} />,
  },
};

const jobTypeColors: Record<JobType, string> = {
  "دوام كامل": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "دوام جزئي": "bg-purple-500/10 text-purple-400 border-purple-500/20",
  "عقد مؤقت": "bg-orange-500/10 text-orange-400 border-orange-500/20",
  "عن بُعد": "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
};

const fmt = (n: number) => n.toLocaleString("ar-EG");

// ─── New Job Modal ─────────────────────────────────────────────────────────────
function NewJobModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-xl mx-4 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200"
        dir="rtl"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border sticky top-0 bg-card z-10">
          <div className="flex items-center gap-2">
            <Briefcase size={18} className="text-primary" />
            <h3 className="font-black text-foreground text-base">
              نشر وظيفة شاغرة جديدة
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-bg3 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-black text-muted-foreground">
              المسمى الوظيفي
            </label>
            <input
              type="text"
              placeholder="مثال: مطور ويب Full Stack..."
              className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">
                الإدارة / القسم
              </label>
              <select className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none">
                <option>تقنية المعلومات</option>
                <option>إدارة المبيعات</option>
                <option>الموارد البشرية</option>
                <option>التسويق</option>
                <option>المحاسبة</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">
                نوع الوظيفة
              </label>
              <select className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none">
                <option>دوام كامل</option>
                <option>دوام جزئي</option>
                <option>عقد مؤقت</option>
                <option>عن بُعد</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">
                الموقع الجغرافي
              </label>
              <input
                type="text"
                placeholder="القاهرة - الفرع الرئيسي"
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">
                الحد الأدنى للخبرة (سنوات)
              </label>
              <input
                type="number"
                placeholder="0"
                min={0}
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">
                الراتب من (ج.م)
              </label>
              <input
                type="number"
                placeholder="5000"
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">
                الراتب إلى (ج.م)
              </label>
              <input
                type="number"
                placeholder="10000"
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">
                آخر موعد للتقديم
              </label>
              <input
                type="date"
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">
                حالة الإعلان
              </label>
              <select className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none">
                <option>نشط</option>
                <option>مسودة</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-black text-muted-foreground">
              المؤهل والتعليم المطلوب
            </label>
            <input
              type="text"
              placeholder="بكالوريوس علوم حاسب أو ما يعادله..."
              className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-black text-muted-foreground">
              وصف الوظيفة والمهام المطلوبة
            </label>
            <textarea
              rows={4}
              placeholder="اكتب تفاصيل الوظيفة والمتطلبات..."
              className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-5 border-t border-border sticky bottom-0 bg-card">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-border text-sm font-bold text-muted-foreground hover:bg-bg3 transition-colors"
          >
            إلغاء
          </button>
          <button className="flex items-center gap-2 bg-primary hover:bg-red-hot text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/20 transition-all">
            <Plus size={15} strokeWidth={3} />
            نشر الوظيفة
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function JobsPage() {
  const [search, setSearch] = useState("");
  const [perPage, setPerPage] = useState("10");
  const [statusFilter, setStatusFilter] = useState<JobStatus | "all">("all");
  const [showModal, setShowModal] = useState(false);

  const filtered = JOBS.filter((j) => {
    const q = search.toLowerCase();
    const matchSearch =
      q === "" ||
      j.title.toLowerCase().includes(q) ||
      j.department.toLowerCase().includes(q) ||
      j.id.toLowerCase().includes(q);
    const matchStatus = statusFilter === "all" || j.status === statusFilter;
    return matchSearch && matchStatus;
  });

  // Summary
  const activeCount = JOBS.filter((j) => j.status === "نشط").length;
  const draftCount = JOBS.filter((j) => j.status === "مسودة").length;
  const closedCount = JOBS.filter((j) => j.status === "مغلق").length;
  const totalApplicants = JOBS.reduce((s, j) => s + j.applicants, 0);

  return (
    <>
      {showModal && <NewJobModal onClose={() => setShowModal(false)} />}

      <div
        className="space-y-5 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500"
        dir="rtl"
      >
        {/* ── Page Header ─────────────────────────────────────────────── */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div>
            <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
              <Briefcase size={22} className="text-primary" />
              شواغر وإعلانات الوظائف المتاحة
            </h1>
            <p className="text-sm text-muted-foreground mt-1 font-medium">
              إضافة وإدارة إعلانات الوظائف المتاحة وعرضها والتقدم إليها وإتاحتها للمتقدمين الموسعة
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-primary hover:bg-red-hot text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/20 hover:-translate-y-0.5 transition-all self-start lg:self-auto"
          >
            <Plus size={16} strokeWidth={3} />
            نشر وظيفة شاغرة
          </button>
        </div>

        {/* ── Summary Cards ─────────────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:border-emerald-500/30 transition-colors group">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <CheckCircle size={18} className="text-emerald-500" />
            </div>
            <div>
              <p className="text-[11px] font-black text-muted-foreground">وظائف نشطة</p>
              <p className="text-2xl font-black text-emerald-500 leading-none mt-0.5">{activeCount}</p>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:border-blue-500/30 transition-colors group">
            <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Clock size={18} className="text-blue-400" />
            </div>
            <div>
              <p className="text-[11px] font-black text-muted-foreground">مسودات</p>
              <p className="text-2xl font-black text-blue-400 leading-none mt-0.5">{draftCount}</p>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:border-red-500/30 transition-colors group">
            <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <XCircle size={18} className="text-red-500" />
            </div>
            <div>
              <p className="text-[11px] font-black text-muted-foreground">مغلقة</p>
              <p className="text-2xl font-black text-red-500 leading-none mt-0.5">{closedCount}</p>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:border-amber-500/30 transition-colors group">
            <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Users size={18} className="text-amber-500" />
            </div>
            <div>
              <p className="text-[11px] font-black text-muted-foreground">إجمالي المتقدمين</p>
              <p className="text-2xl font-black text-amber-500 leading-none mt-0.5">{totalApplicants}</p>
            </div>
          </div>
        </div>

        {/* ── Table Container ────────────────────────────────────────── */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">
          {/* Toolbar */}
          <div className="px-5 py-4 border-b border-border flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-bg3/10">
            <h2 className="font-black text-sm flex items-center gap-2 text-foreground">
              <Briefcase size={16} className="text-primary" />
              قائمة شواغر العمل الحالية
            </h2>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-muted-foreground">البحث السريع:</span>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="ابحث بالوظيفة أو الإدارة..."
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
                </select>
                <span>سجلات</span>
              </div>
            </div>
          </div>

          {/* Export Buttons */}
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
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground w-56">
                    <button className="flex items-center gap-1 hover:text-foreground transition-colors">
                      المسمى الوظيفي
                      <ChevronDown size={13} />
                    </button>
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground">الإدارة</th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground">النوع والموقع</th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground">شروط المتقدم</th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground text-center">المتقدمون</th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground">آخر موعد</th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground text-center">الحالة</th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground w-28 text-center">العمليات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-16 text-center">
                      <div className="flex flex-col items-center gap-3 text-muted-foreground">
                        <Briefcase size={36} className="opacity-20" />
                        <p className="text-sm font-bold">لا توجد بيانات متاحة في هذا الجدول</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filtered.map((j) => {
                    const sc = statusConfig[j.status];
                    return (
                      <tr key={j.id} className="hover:bg-bg3/20 transition-colors group">
                        {/* Title */}
                        <td className="px-5 py-3.5">
                          <div>
                            <p className="font-black text-foreground text-xs">{j.title}</p>
                            <p className="text-[10px] font-mono font-bold text-muted-foreground mt-0.5">{j.id}</p>
                          </div>
                        </td>

                        {/* Department */}
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-1.5">
                            <Building2 size={13} className="text-muted-foreground shrink-0" />
                            <span className="text-xs font-bold text-foreground">{j.department}</span>
                          </div>
                        </td>

                        {/* Type & Location */}
                        <td className="px-5 py-3.5">
                          <div className="space-y-1">
                            <span className={`inline-flex items-center border px-2 py-0.5 rounded-lg text-[10px] font-black ${jobTypeColors[j.type]}`}>
                              {j.type}
                            </span>
                            <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-bold">
                              <MapPin size={10} />
                              {j.location}
                            </div>
                          </div>
                        </td>

                        {/* Requirements */}
                        <td className="px-5 py-3.5">
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-bold">
                              <GraduationCap size={10} className="shrink-0" />
                              <span className="truncate max-w-[160px]">{j.education}</span>
                            </div>
                            <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-bold">
                              <CalendarDays size={10} />
                              خبرة لا تقل عن {j.minExperience} سنوات
                            </div>
                            <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-500">
                              <DollarSign size={10} />
                              {fmt(j.salaryMin)} – {fmt(j.salaryMax)} ج.م
                            </div>
                          </div>
                        </td>

                        {/* Applicants */}
                        <td className="px-5 py-3.5 text-center">
                          <div className="flex flex-col items-center gap-0.5">
                            <span className="font-black text-foreground text-lg leading-none">{j.applicants}</span>
                            <span className="text-[10px] text-muted-foreground font-bold">متقدم</span>
                          </div>
                        </td>

                        {/* Deadline */}
                        <td className="px-5 py-3.5 text-xs font-semibold text-muted-foreground whitespace-nowrap" dir="ltr">
                          {j.deadline}
                        </td>

                        {/* Status */}
                        <td className="px-5 py-3.5 text-center">
                          <span className={`inline-flex items-center justify-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-black whitespace-nowrap ${sc.className}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${sc.dot} inline-block shrink-0`} />
                            {j.status === "نشط" ? "نشط (مستمر استقبال الطلبات)" : j.status}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="px-5 py-3.5">
                          <div className="flex items-center justify-center gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                            <button
                              className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-500 hover:bg-blue-500 hover:text-white flex items-center justify-center transition-colors border border-blue-500/20"
                              title="عرض التفاصيل"
                            >
                              <Eye size={13} />
                            </button>
                            <button
                              className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white flex items-center justify-center transition-colors border border-emerald-500/20"
                              title="تعديل"
                            >
                              <Edit size={13} />
                            </button>
                            <button
                              className="w-7 h-7 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors border border-red-500/20"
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
              عرض من 1 إلى {filtered.length} من أصل {JOBS.length} سجل
            </span>
            <div className="flex items-center gap-1">
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">الأول</button>
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">السابق</button>
              <button className="px-3 py-1.5 rounded-lg bg-primary text-white shadow-sm font-black">1</button>
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">التالي</button>
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">الأخير</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
