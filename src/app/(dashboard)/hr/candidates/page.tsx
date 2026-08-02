"use client";

import { useState } from "react";
import {
  UserSearch,
  Plus,
  Copy,
  FileSpreadsheet,
  FileText,
  Printer,
  Eye,
  Trash2,
  ChevronDown,
  Star,
  Briefcase,
  ExternalLink,
  X,
  CheckCircle,
  XCircle,
  Clock,
  UserCheck,
  ClipboardList,
  GraduationCap,
  Calendar,
  Phone,
  Mail,
  FileUser,
  ArrowUpRight,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type CandidateStage =
  | "جديد"
  | "فحص أولي"
  | "مقابلة"
  | "مقبول"
  | "تم التعيين"
  | "مرفوض";

interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  targetJob: string;
  education: string;
  experienceYears: number;
  appliedAt: string;
  stage: CandidateStage;
  rating: number; // 1-5
  cvUrl?: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const CANDIDATES: Candidate[] = [
  {
    id: "APP-2026-001",
    name: "Abdo Elbanaa",
    email: "mytraining@gmail.com",
    phone: "01200832506",
    targetJob: "مطور ويب",
    education: "بكالوريوس علوم حاسب",
    experienceYears: 4,
    appliedAt: "2026-06-25T22:19:00",
    stage: "تم التعيين",
    rating: 5,
  },
  {
    id: "APP-2026-002",
    name: "سارة مصطفى النجار",
    email: "sara.najjar@email.com",
    phone: "01011223344",
    targetJob: "محاسب أول",
    education: "بكالوريوس محاسبة",
    experienceYears: 6,
    appliedAt: "2026-06-27T10:00:00",
    stage: "مقابلة",
    rating: 4,
  },
  {
    id: "APP-2026-003",
    name: "خالد أحمد سليمان",
    email: "khaled.s@email.com",
    phone: "01155667788",
    targetJob: "مهندس مبيعات",
    education: "بكالوريوس هندسة",
    experienceYears: 3,
    appliedAt: "2026-06-28T14:30:00",
    stage: "فحص أولي",
    rating: 3,
  },
  {
    id: "APP-2026-004",
    name: "منى عبدالرحمن فاروق",
    email: "mona.farouk@email.com",
    phone: "01099887766",
    targetJob: "أخصائي موارد بشرية",
    education: "بكالوريوس إدارة أعمال",
    experienceYears: 5,
    appliedAt: "2026-06-29T09:15:00",
    stage: "مقبول",
    rating: 4,
  },
  {
    id: "APP-2026-005",
    name: "عمر حسن إبراهيم",
    email: "omar.hassan@email.com",
    phone: "01234567890",
    targetJob: "مطور ويب",
    education: "دبلوم علوم حاسب",
    experienceYears: 1,
    appliedAt: "2026-06-30T08:00:00",
    stage: "مرفوض",
    rating: 2,
  },
  {
    id: "APP-2026-006",
    name: "نورهان طارق الشيمي",
    email: "nourhan.t@email.com",
    phone: "01066554433",
    targetJob: "مصمم جرافيك",
    education: "بكالوريوس فنون تطبيقية",
    experienceYears: 2,
    appliedAt: "2026-06-30T11:45:00",
    stage: "جديد",
    rating: 3,
  },
];

// ─── Stage Config ──────────────────────────────────────────────────────────────
const stageConfig: Record<
  CandidateStage,
  { className: string; dot: string; icon: React.ReactNode }
> = {
  جديد: {
    className: "bg-blue-500/10 border border-blue-500/20 text-blue-400",
    dot: "bg-blue-400",
    icon: <Clock size={11} />,
  },
  "فحص أولي": {
    className: "bg-purple-500/10 border border-purple-500/20 text-purple-400",
    dot: "bg-purple-400",
    icon: <ClipboardList size={11} />,
  },
  مقابلة: {
    className: "bg-amber-500/10 border border-amber-500/20 text-amber-500",
    dot: "bg-amber-500",
    icon: <UserSearch size={11} />,
  },
  مقبول: {
    className: "bg-cyan-500/10 border border-cyan-500/20 text-cyan-400",
    dot: "bg-cyan-400",
    icon: <CheckCircle size={11} />,
  },
  "تم التعيين": {
    className: "bg-emerald-500/10 border border-emerald-500/20 text-emerald-500",
    dot: "bg-emerald-500",
    icon: <UserCheck size={11} />,
  },
  مرفوض: {
    className: "bg-red-500/10 border border-red-500/20 text-red-500",
    dot: "bg-red-500",
    icon: <XCircle size={11} />,
  },
};

// ─── Star Rating ──────────────────────────────────────────────────────────────
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={11}
          className={
            s <= rating
              ? "fill-amber-400 text-amber-400"
              : "fill-transparent text-muted-foreground/30"
          }
        />
      ))}
    </div>
  );
}

// ─── Add Candidate Modal ───────────────────────────────────────────────────────
function AddCandidateModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-lg mx-4 animate-in zoom-in-95 duration-200"
        dir="rtl"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div className="flex items-center gap-2">
            <UserSearch size={18} className="text-primary" />
            <h3 className="font-black text-foreground text-base">
              إضافة متقدم جديد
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
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5 col-span-2">
              <label className="text-xs font-black text-muted-foreground">الاسم الكامل</label>
              <input
                type="text"
                placeholder="اسم المتقدم..."
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">البريد الإلكتروني</label>
              <input
                type="email"
                placeholder="email@example.com"
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">رقم الهاتف</label>
              <input
                type="tel"
                placeholder="01XXXXXXXXX"
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">الوظيفة المستهدفة</label>
              <select className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none">
                <option>مطور ويب</option>
                <option>محاسب أول</option>
                <option>مهندس مبيعات</option>
                <option>أخصائي موارد بشرية</option>
                <option>مصمم جرافيك</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">التعليم والمؤهل</label>
              <input
                type="text"
                placeholder="بكالوريوس..."
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground">سنوات الخبرة</label>
              <input
                type="number"
                placeholder="0"
                min={0}
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-1.5 col-span-2">
              <label className="text-xs font-black text-muted-foreground">رفع السيرة الذاتية (CV)</label>
              <div className="w-full bg-bg3/50 border border-dashed border-border rounded-xl px-4 py-4 flex flex-col items-center gap-2 cursor-pointer hover:border-primary/50 transition-colors">
                <FileUser size={20} className="text-muted-foreground" />
                <p className="text-xs font-bold text-muted-foreground">
                  اسحب الملف هنا أو{" "}
                  <span className="text-primary">اختر من جهازك</span>
                </p>
                <p className="text-[10px] text-muted-foreground">PDF, DOCX — حتى 5MB</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-5 border-t border-border">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-border text-sm font-bold text-muted-foreground hover:bg-bg3 transition-colors"
          >
            إلغاء
          </button>
          <button className="flex items-center gap-2 bg-primary hover:bg-red-hot text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/20 transition-all">
            <Plus size={15} strokeWidth={3} />
            إضافة المتقدم
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function CandidatesPage() {
  const [search, setSearch] = useState("");
  const [perPage, setPerPage] = useState("10");
  const [stageFilter, setStageFilter] = useState<CandidateStage | "all">("all");
  const [showModal, setShowModal] = useState(false);

  const filtered = CANDIDATES.filter((c) => {
    const q = search.toLowerCase();
    const matchSearch =
      q === "" ||
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.targetJob.includes(search) ||
      c.id.toLowerCase().includes(q);
    const matchStage = stageFilter === "all" || c.stage === stageFilter;
    return matchSearch && matchStage;
  });

  // Stage counts
  const counts: Record<string, number> = {
    الكل: CANDIDATES.length,
    مقبول: CANDIDATES.filter((c) => c.stage === "مقبول").length,
    "فحص أولي": CANDIDATES.filter((c) => c.stage === "فحص أولي").length,
    مقابلة: CANDIDATES.filter((c) => c.stage === "مقابلة").length,
    "تم التعيين": CANDIDATES.filter((c) => c.stage === "تم التعيين").length,
    مرفوض: CANDIDATES.filter((c) => c.stage === "مرفوض").length,
  };

  const summaryCards = [
    { label: "الكل", value: counts["الكل"], color: "text-foreground", bg: "bg-bg3/50 border-border" },
    { label: "مقبول", value: counts["مقبول"], color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/20" },
    { label: "فحص أولي (Screening)", value: counts["فحص أولي"], color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
    { label: "مقابلة (Interview)", value: counts["مقابلة"], color: "text-amber-500", bg: "bg-amber-500/10 border-amber-500/20" },
    { label: "معين (Hired)", value: counts["تم التعيين"], color: "text-emerald-500", bg: "bg-emerald-500/10 border-emerald-500/20" },
    { label: "مرفوضة (Rejected)", value: counts["مرفوض"], color: "text-red-500", bg: "bg-red-500/10 border-red-500/20" },
  ];

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleString("ar-EG", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <>
      {showModal && <AddCandidateModal onClose={() => setShowModal(false)} />}

      <div
        className="space-y-5 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500"
        dir="rtl"
      >
        {/* ── Page Header ─────────────────────────────────────────────── */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div>
            <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
              <UserSearch size={22} className="text-primary" />
              طلبات التوظيف والتقدم للعمل
            </h1>
            <p className="text-sm text-muted-foreground mt-1 font-medium">
              متابعة وتقييم المتقدمين لوظائف الصادرة وإدارة مراحل المقابلات وطلبات التوظيف
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <button className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-blue-500/20 hover:-translate-y-0.5 transition-all">
              <ExternalLink size={15} strokeWidth={2.5} />
              بوابة التقديم العامة
            </button>
            <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/20 hover:-translate-y-0.5 transition-all">
              <Briefcase size={15} strokeWidth={2.5} />
              الشواغر الوظيفية
            </button>
          </div>
        </div>

        {/* ── Pipeline Summary Cards ───────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {summaryCards.map((card) => (
            <button
              key={card.label}
              onClick={() => {
                if (card.label === "الكل") setStageFilter("all");
                else if (card.label.includes("مقبول") && !card.label.includes("Hired")) setStageFilter("مقبول");
                else if (card.label.includes("Screening")) setStageFilter("فحص أولي");
                else if (card.label.includes("Interview")) setStageFilter("مقابلة");
                else if (card.label.includes("Hired")) setStageFilter("تم التعيين");
                else if (card.label.includes("Rejected")) setStageFilter("مرفوض");
              }}
              className={`bg-card border rounded-2xl p-4 flex flex-col items-center gap-1 text-center hover:shadow-md transition-all hover:-translate-y-0.5 ${card.bg}`}
            >
              <p className={`text-2xl font-black ${card.color}`}>
                {card.value}
              </p>
              <p className="text-[10px] font-black text-muted-foreground leading-tight">
                {card.label}
              </p>
            </button>
          ))}
        </div>

        {/* ── Table Container ────────────────────────────────────────── */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">
          {/* Toolbar */}
          <div className="px-5 py-4 border-b border-border flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-bg3/10">
            <h2 className="font-black text-sm flex items-center gap-2 text-foreground">
              <UserSearch size={16} className="text-primary" />
              جدول المتقدمين الحاليين
            </h2>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-muted-foreground">
                  البحث السريع:
                </span>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="ابحث بالاسم أو الوظيفة..."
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
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground w-52">
                    <button className="flex items-center gap-1 hover:text-foreground transition-colors">
                      المتقدم للوظيفة
                      <ChevronDown size={13} />
                    </button>
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground">
                    الوظيفة المستهدفة
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground">
                    التعليم والمؤهل
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground text-center">
                    سنوات الخبرة
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground">
                    تاريخ التقديم
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground text-center">
                    مرحلة التوظيف
                  </th>
                  <th className="px-5 py-4 text-xs font-black text-muted-foreground w-44 text-center">
                    الملف و CV
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-16 text-center">
                      <div className="flex flex-col items-center gap-3 text-muted-foreground">
                        <UserSearch size={36} className="opacity-20" />
                        <p className="text-sm font-bold">
                          لا توجد بيانات متاحة في هذا الجدول
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filtered.map((c) => {
                    const sc = stageConfig[c.stage];
                    return (
                      <tr
                        key={c.id}
                        className="hover:bg-bg3/20 transition-colors group"
                      >
                        {/* Candidate */}
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black text-sm shrink-0 border border-primary/20">
                              {c.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-black text-foreground text-xs">
                                {c.name}
                              </p>
                              <p className="text-[10px] font-bold text-muted-foreground mt-0.5 flex items-center gap-1">
                                <Mail size={9} />
                                {c.email}
                              </p>
                              <p className="text-[10px] font-bold text-muted-foreground mt-0.5 flex items-center gap-1">
                                <Phone size={9} />
                                {c.phone}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Target Job */}
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-1.5">
                            <Briefcase size={13} className="text-muted-foreground shrink-0" />
                            <span className="font-bold text-foreground text-xs">
                              {c.targetJob}
                            </span>
                          </div>
                        </td>

                        {/* Education */}
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-1.5">
                            <GraduationCap size={13} className="text-muted-foreground shrink-0" />
                            <span className="text-xs font-semibold text-muted-foreground">
                              {c.education}
                            </span>
                          </div>
                        </td>

                        {/* Experience */}
                        <td className="px-5 py-3.5 text-center">
                          <div className="flex flex-col items-center gap-1">
                            <span className="font-black text-foreground text-sm">
                              {c.experienceYears}
                            </span>
                            <span className="text-[10px] text-muted-foreground font-bold">
                              سنوات
                            </span>
                            <StarRating rating={c.rating} />
                          </div>
                        </td>

                        {/* Applied At */}
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground whitespace-nowrap">
                            <Calendar size={12} className="shrink-0" />
                            {formatDate(c.appliedAt)}
                          </div>
                        </td>

                        {/* Stage */}
                        <td className="px-5 py-3.5 text-center">
                          <span
                            className={`inline-flex items-center justify-center gap-1 rounded-full px-3 py-1 text-[10px] font-black ${sc.className}`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${sc.dot} inline-block`}
                            />
                            {c.stage}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="px-5 py-3.5">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white text-[10px] font-black transition-colors border border-emerald-500/20"
                              title="مراجعة وتقييم"
                            >
                              <Eye size={11} />
                              مراجعة وتقييم
                            </button>
                            <button
                              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white text-[10px] font-black transition-colors border border-red-500/20"
                              title="إدارة التقديم"
                            >
                              <Trash2 size={11} />
                              إدارة فاشلة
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
              عرض من 1 إلى {filtered.length} من أصل {CANDIDATES.length} سجل
            </span>
            <div className="flex items-center gap-1">
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">
                الأول
              </button>
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">
                السابق
              </button>
              <button className="px-3 py-1.5 rounded-lg bg-primary text-white shadow-sm font-black">
                1
              </button>
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">
                التالي
              </button>
              <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">
                الأخير
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
