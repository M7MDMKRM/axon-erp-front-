"use client";

import { useState } from "react";
import {
  Plus, Search, ArrowLeftRight, CalendarDays,
  Wrench, Phone, Mail, Star, CheckCircle2, Clock,
  Edit, Trash2, Eye, UserX,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Technician {
  id: number;
  name: string;
  specialty: string;
  phone: string;
  email: string;
  activeTickets: number;
  completedTickets: number;
  rating: number;
  status: "نشط" | "غير نشط";
  joinDate: string;
  initials: string;
  color: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const TECHNICIANS: Technician[] = [
  {
    id: 1,
    name: "أحمد سالم",
    specialty: "أجهزة الحاسوب والشبكات",
    phone: "0501234567",
    email: "ahmed.salem@axon.com",
    activeTickets: 4,
    completedTickets: 87,
    rating: 4.8,
    status: "نشط",
    joinDate: "2024-03-15",
    initials: "أس",
    color: "bg-blue-500",
  },
  {
    id: 2,
    name: "كريم وليد",
    specialty: "أجهزة الطباعة والمسح",
    phone: "0509876543",
    email: "karim.walid@axon.com",
    activeTickets: 2,
    completedTickets: 63,
    rating: 4.6,
    status: "نشط",
    joinDate: "2024-06-01",
    initials: "كو",
    color: "bg-emerald-500",
  },
  {
    id: 3,
    name: "محمود حسن",
    specialty: "أنظمة الأمن والمراقبة",
    phone: "0555544433",
    email: "mahmoud.hassan@axon.com",
    activeTickets: 3,
    completedTickets: 112,
    rating: 4.9,
    status: "نشط",
    joinDate: "2023-11-20",
    initials: "مح",
    color: "bg-purple-500",
  },
  {
    id: 4,
    name: "هاني سمير",
    specialty: "أنظمة UPS والطاقة",
    phone: "0511122233",
    email: "hani.samir@axon.com",
    activeTickets: 0,
    completedTickets: 45,
    rating: 4.4,
    status: "غير نشط",
    joinDate: "2024-01-10",
    initials: "هس",
    color: "bg-amber-500",
  },
];

// ─── Rating Stars ─────────────────────────────────────────────────────────────
function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(star => (
        <Star
          key={star}
          size={12}
          className={star <= Math.round(rating) ? "text-amber-400 fill-amber-400" : "text-gray-600"}
        />
      ))}
      <span className="text-xs font-black text-foreground mr-1">{rating}</span>
    </div>
  );
}

// ─── Technician Card ──────────────────────────────────────────────────────────
function TechnicianCard({ tech }: { tech: Technician }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group flex flex-col gap-4">

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-14 h-14 rounded-2xl ${tech.color} text-white flex items-center justify-center text-lg font-black shadow-lg shrink-0`}>
            {tech.initials}
          </div>
          <div>
            <p className="font-black text-foreground text-base">{tech.name}</p>
            <p className="text-xs text-muted-foreground font-semibold mt-0.5">{tech.specialty}</p>
            <RatingStars rating={tech.rating} />
          </div>
        </div>

        {/* Status */}
        <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border flex items-center gap-1 ${
          tech.status === "نشط"
            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/25"
            : "bg-red-500/10 text-red-500 border-red-500/25"
        }`}>
          <span className={`w-1.5 h-1.5 rounded-full ${tech.status === "نشط" ? "bg-emerald-400" : "bg-red-400"}`} />
          {tech.status}
        </span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-bg3/50 border border-border rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1.5 text-amber-500 mb-1">
            <Clock size={14} />
            <span className="text-xs font-bold">نشطة</span>
          </div>
          <p className="text-2xl font-black text-foreground">{tech.activeTickets}</p>
          <p className="text-[10px] text-muted-foreground font-semibold">تذكرة مفتوحة</p>
        </div>
        <div className="bg-bg3/50 border border-border rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1.5 text-emerald-500 mb-1">
            <CheckCircle2 size={14} />
            <span className="text-xs font-bold">مكتملة</span>
          </div>
          <p className="text-2xl font-black text-foreground">{tech.completedTickets}</p>
          <p className="text-[10px] text-muted-foreground font-semibold">تذكرة منجزة</p>
        </div>
      </div>

      {/* Contact */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs text-muted-foreground font-semibold">
          <Phone size={12} className="text-primary shrink-0" />
          <span dir="ltr">{tech.phone}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground font-semibold">
          <Mail size={12} className="text-primary shrink-0" />
          <span dir="ltr" className="truncate">{tech.email}</span>
        </div>
      </div>

      {/* Join date */}
      <div className="flex items-center justify-between pt-1 border-t border-border">
        <span className="text-[11px] text-muted-foreground font-semibold" dir="ltr">
          منذ {tech.joinDate}
        </span>
        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-blue-500/10 hover:text-blue-500 flex items-center justify-center transition-colors text-muted-foreground" title="عرض">
            <Eye size={13} />
          </button>
          <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-amber-500/10 hover:text-amber-500 flex items-center justify-center transition-colors text-muted-foreground" title="تعديل">
            <Edit size={13} />
          </button>
          <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-colors text-muted-foreground" title="حذف">
            <Trash2 size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function TechniciansPage() {
  const [search, setSearch]     = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo]     = useState("");
  const [filterStatus, setFilterStatus] = useState<"الكل" | "نشط" | "غير نشط">("الكل");

  /* ── Filter ── */
  const filtered = TECHNICIANS.filter(t => {
    const matchStatus = filterStatus === "الكل" || t.status === filterStatus;
    const q = search.toLowerCase();
    const matchSearch = q === "" || t.name.includes(search) || t.specialty.includes(search);
    return matchStatus && matchSearch;
  });

  return (
    <div
      className="space-y-5 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500"
      dir="rtl"
    >
      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <Wrench size={22} className="text-primary" />
            فنيو صيانة الأجهزة والخدمات
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            إدارة فنيي التخصص وتقييم أعمالهم وإدارة التذاكر المسندة إليهم حسب الأداء الفردي
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Date filter bar */}
          <div className="flex items-center bg-bg3 border border-border rounded-xl p-1.5 px-4 text-sm font-semibold shadow-inner gap-2">
            <CalendarDays size={15} className="text-muted-foreground" />
            <span className="text-muted-foreground">الفترة:</span>
            <span className="text-primary cursor-pointer hover:underline font-bold">تصفية سريعة</span>
            <span className="text-border">|</span>
            <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)}
              className="bg-transparent text-xs font-bold text-foreground focus:outline-none w-28" />
            <ArrowLeftRight size={13} className="text-muted-foreground" />
            <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)}
              className="bg-transparent text-xs font-bold text-foreground focus:outline-none w-28" />
          </div>

          {/* Add button */}
          <button className="flex items-center gap-2 bg-primary hover:bg-red-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
            <Plus size={16} strokeWidth={3} />
            إضافة فني جديد
          </button>
        </div>
      </div>

      {/* ── Filters Row ─────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        {/* Status tabs */}
        <div className="flex gap-2">
          {(["الكل", "نشط", "غير نشط"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setFilterStatus(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all duration-200 ${
                filterStatus === tab
                  ? "bg-primary text-white border-primary shadow-md shadow-primary/25"
                  : "bg-card text-muted-foreground border-border hover:text-foreground hover:bg-bg3"
              }`}
            >
              {tab}
              <span className={`mr-2 text-[10px] font-black px-1.5 py-0.5 rounded-full ${
                filterStatus === tab ? "bg-white/20" : "bg-bg3"
              }`}>
                {tab === "الكل"
                  ? TECHNICIANS.length
                  : TECHNICIANS.filter(t => t.status === tab).length}
              </span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="البحث عن فني..."
            className="bg-card border border-border rounded-xl py-2 pl-4 pr-9 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-right w-52 transition-shadow"
          />
        </div>
      </div>

      {/* ── Cards Grid / Empty State ─────────────────────────────── */}
      {filtered.length === 0 ? (
        <div className="bg-card border border-border rounded-2xl p-16 flex flex-col items-center gap-4 text-muted-foreground">
          <div className="w-20 h-20 rounded-2xl bg-bg3 flex items-center justify-center">
            <UserX size={36} className="opacity-30" />
          </div>
          <p className="text-base font-black">لا يوجد فنيون مسجلون حالياً</p>
          <p className="text-sm font-semibold text-center max-w-xs">
            قم بإضافة أول فني من خلال زر إضافة فنيو الصيانة الرئيسي
          </p>
          <button className="flex items-center gap-2 bg-primary hover:bg-red-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/25 transition-all mt-2">
            <Plus size={16} strokeWidth={3} />
            إضافة فني جديد
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map(tech => (
            <TechnicianCard key={tech.id} tech={tech} />
          ))}
        </div>
      )}

      {/* ── Count bar ───────────────────────────────────────────── */}
      {filtered.length > 0 && (
        <p className="text-xs font-bold text-muted-foreground text-center">
          عرض {filtered.length} من أصل {TECHNICIANS.length} فني
        </p>
      )}
    </div>
  );
}
