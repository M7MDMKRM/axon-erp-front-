"use client";

import { useState } from "react";
import {
  Users, UserPlus, PieChart, Wallet, CircleDollarSign, BadgeDollarSign,
  Search, CalendarDays, ArrowLeftRight, Trash2, Edit, FileText, CheckCircle2
} from "lucide-react";

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (n: number) => {
  const isNeg = n < 0;
  const abs = Math.abs(n).toLocaleString("ar-EG", { minimumFractionDigits: 2 });
  return isNeg ? `${abs}-` : abs;
};

// ─── Mock Data ────────────────────────────────────────────────────────────────
const PARTNERS = [
  {
    id: "1",
    name: "الأستاذ خالد الفارس",
    subName: "رقم الشريك: 21",
    committedCapital: 100000.00,
    paidCapital: 100000.00,
    profitShare: 40,
    currentBalance: -3000.00,
    phone: "0502223324",
    email: "fares@example.com",
    isActive: true,
  },
  {
    id: "2",
    name: "المهندس أحمد البنا",
    subName: "رقم الشريك: 15",
    committedCapital: 150000.00,
    paidCapital: 150000.00,
    profitShare: 60,
    currentBalance: -4000.00,
    phone: "0501112233",
    email: "albanna@example.com",
    isActive: true,
  },
];

const STATS = {
  totalCommitted: 250000.00,
  totalPaid: 250000.00,
  paidPercentage: 100.0,
  netCurrentBalances: -7000.00,
  partnersCount: 2,
};

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function PartnersEquityPage() {
  const [search, setSearch] = useState("");
  const [perPage, setPerPage] = useState("10");

  const filtered = PARTNERS.filter(p =>
    search === "" ||
    p.name.includes(search) ||
    p.phone.includes(search)
  );

  return (
    <div
      className="space-y-5 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500"
      dir="rtl"
    >
      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <Users size={22} className="text-primary" />
            لوحة تحكم نظام الشركاء
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            لوحة ذكية موحدة لمتابعة رؤوس الأموال والحسابات الجارية وتوزيعات الأرباح بشكل شامل ميسر
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center bg-bg3 border border-border rounded-xl p-1.5 px-4 text-sm font-semibold shadow-inner gap-2">
            <CalendarDays size={15} className="text-muted-foreground" />
            <span className="text-muted-foreground">الفترة:</span>
            <span className="text-primary cursor-pointer hover:underline font-bold">تصفية سريعة</span>
            <span className="text-border">|</span>
            <span className="text-muted-foreground cursor-pointer hover:text-foreground">من تاريخ</span>
            <ArrowLeftRight size={13} className="text-muted-foreground" />
            <span className="text-muted-foreground cursor-pointer hover:text-foreground">إلى تاريخ</span>
          </div>

          <button className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-amber-500/20 hover:-translate-y-0.5 transition-all">
            <PieChart size={16} strokeWidth={3} />
            توزيع الأرباح الدورية
          </button>
          
          <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/20 hover:-translate-y-0.5 transition-all">
            <UserPlus size={16} strokeWidth={3} />
            تسجيل شريك جديد
          </button>
        </div>
      </div>

      {/* ── Stat Cards ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Committed Capital */}
        <div className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between shadow-sm">
          <div className="text-right">
            <p className="text-[11px] font-bold text-muted-foreground">إجمالي رأس المال المقرر</p>
            <p className="text-xl font-black text-foreground mt-1">{fmt(STATS.totalCommitted)}</p>
            <p className="text-[10px] text-emerald-500 font-bold mt-1">الحصص المسجلة</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center shrink-0">
            <CircleDollarSign size={24} className="text-cyan-500" />
          </div>
        </div>

        {/* Paid Capital */}
        <div className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between shadow-sm">
          <div className="text-right">
            <p className="text-[11px] font-bold text-muted-foreground">رأس المال المدفوع فعلياً</p>
            <p className="text-xl font-black text-emerald-500 mt-1">{fmt(STATS.totalPaid)}</p>
            <p className="text-[10px] text-emerald-500 font-bold mt-1">نسبة السداد: %{STATS.paidPercentage}</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
            <BadgeDollarSign size={24} className="text-emerald-500" />
          </div>
        </div>

        {/* Current Balances */}
        <div className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between shadow-sm">
          <div className="text-right">
            <p className="text-[11px] font-bold text-muted-foreground">صافي الحسابات الجارية</p>
            <p className="text-xl font-black text-red-500 mt-1" dir="ltr">{fmt(STATS.netCurrentBalances)}</p>
            <p className="text-[10px] text-red-500 font-bold mt-1">مدين للشركاء (عليه)</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center shrink-0">
            <Users size={24} className="text-rose-500" />
          </div>
        </div>

        {/* Partners Count */}
        <div className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between shadow-sm">
          <div className="text-right">
            <p className="text-[11px] font-bold text-muted-foreground">الشركاء المساهمين</p>
            <p className="text-xl font-black text-foreground mt-1">{STATS.partnersCount} <span className="text-sm">شريكين</span></p>
            <p className="text-[10px] text-amber-500 font-bold mt-1">من أصل لا مسجلين</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
            <Wallet size={24} className="text-amber-500" />
          </div>
        </div>

      </div>

      {/* ── Table Section ──────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">
        
        {/* Table Header */}
        <div className="px-5 py-4 border-b border-border flex justify-between items-center bg-bg3/20 flex-wrap gap-3">
          <h2 className="font-black text-foreground text-sm flex items-center gap-2">
            <FileText size={16} className="text-primary" />
            بيانات الشركاء والحصص المالية بالتفصيل
          </h2>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
              <span>entries per page</span>
              <select
                value={perPage}
                onChange={e => setPerPage(e.target.value)}
                className="bg-bg3/50 border border-border rounded-lg px-2 py-1.5 text-xs font-bold text-foreground focus:outline-none"
              >
                <option value="10">10</option>
                <option value="25">25</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-muted-foreground">Search:</span>
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="bg-bg3/50 border border-border rounded-lg px-3 py-1.5 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary w-48"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="bg-bg3/40 border-b border-border">
              <tr>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground w-48">اسم الشريك</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground w-36">رأس المال المقرر</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground w-36">رأس المال المسدد</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground text-center">نسبة توزيع الأرباح</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground w-36 text-center">الرصيد الجاري</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground w-40">بيانات الاتصال</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground text-center">الحالة</th>
                <th className="px-5 py-4 text-xs font-black text-muted-foreground w-32">العمليات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(p => (
                <tr key={p.id} className="hover:bg-bg3/20 transition-colors">
                  {/* Name */}
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black shrink-0">
                        {p.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-foreground text-xs">{p.name}</p>
                        <p className="text-[10px] font-bold text-muted-foreground mt-0.5">{p.subName}</p>
                      </div>
                    </div>
                  </td>
                  {/* Committed */}
                  <td className="px-5 py-3 whitespace-nowrap">
                    <span className="font-black text-foreground">{fmt(p.committedCapital)}</span>
                    <span className="text-[10px] text-muted-foreground mr-1 font-bold">ج.م</span>
                  </td>
                  {/* Paid */}
                  <td className="px-5 py-3 whitespace-nowrap">
                    <span className="font-black text-foreground">{fmt(p.paidCapital)}</span>
                    <span className="text-[10px] text-muted-foreground mr-1 font-bold">ج.م</span>
                  </td>
                  {/* Profit Share */}
                  <td className="px-5 py-3 text-center">
                    <span className="inline-flex items-center justify-center bg-bg3 border border-border rounded px-2 py-1 text-xs font-black text-foreground">
                      %{p.profitShare}
                    </span>
                  </td>
                  {/* Current Balance */}
                  <td className="px-5 py-3 text-center whitespace-nowrap">
                    <span className="inline-flex items-center justify-center bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-full px-3 py-1 text-xs font-black">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 ml-1.5 inline-block animate-pulse" />
                      عليه: <span dir="ltr" className="ml-1">{fmt(p.currentBalance)}</span>
                    </span>
                  </td>
                  {/* Contact Info */}
                  <td className="px-5 py-3">
                    <p className="text-[11px] font-bold text-muted-foreground font-mono">{p.phone}</p>
                    <p className="text-[10px] font-semibold text-muted-foreground truncate">{p.email}</p>
                  </td>
                  {/* Status */}
                  <td className="px-5 py-3 text-center">
                    <span className="inline-flex items-center justify-center gap-1 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-full px-2 py-0.5 text-[10px] font-black">
                      <CheckCircle2 size={10} /> نشط
                    </span>
                  </td>
                  {/* Actions */}
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1.5">
                      <button className="w-7 h-7 rounded bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white flex items-center justify-center transition-colors border border-emerald-500/20" title="كشف حساب">
                        <FileText size={13} />
                      </button>
                      <button className="w-7 h-7 rounded bg-blue-500/10 text-blue-500 hover:bg-blue-500 hover:text-white flex items-center justify-center transition-colors border border-blue-500/20" title="تعديل">
                        <Edit size={13} />
                      </button>
                      <button className="w-7 h-7 rounded bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors border border-red-500/20" title="حذف">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border flex items-center justify-between text-xs font-bold text-muted-foreground bg-bg3/10">
          <span>Showing 1 to {filtered.length} of {PARTNERS.length} entries</span>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">«</button>
            <button className="px-3 py-1.5 rounded-lg bg-primary text-white shadow-sm font-black">1</button>
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors opacity-50 cursor-not-allowed">»</button>
          </div>
        </div>

      </div>
    </div>
  );
}
