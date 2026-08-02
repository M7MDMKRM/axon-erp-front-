"use client";

import { useState } from "react";
import {
  Users, Plus, Search, ChevronDown,
  Shield, Mail, Phone, Clock, MoreVertical,
  CheckCircle2, Ban, LockKeyhole, ShieldCheck, UserCog
} from "lucide-react";
import { Button } from "@/components/ui/button";

// ── Types ────────────────────────────────────────────────────────────────────
interface User {
  id: number;
  name: string;
  initials: string;
  email: string;
  phone: string;
  role: string;
  permissions: string;
  lastLogin: string;
  lastLoginTime: string;
  status: "active" | "inactive";
}

// ── Mock Data ─────────────────────────────────────────────────────────────────
const USERS: User[] = [
  { 
    id: 1, name: "المدير العام", initials: "أ", 
    email: "admin@axon.com", phone: "0500000000", 
    role: "المدير العام", permissions: "كل الفروع والمستودعات", 
    lastLogin: "2024-06-18", lastLoginTime: "08:14", status: "active" 
  },
  { 
    id: 2, name: "سليم المبيعات (مندوب مبيعات)", initials: "س", 
    email: "salesman@axon.com", phone: "0505555555", 
    role: "مدير النظام", permissions: "كل الفروع والمستودعات", 
    lastLogin: "2024-06-18", lastLoginTime: "11:34", status: "active" 
  },
  { 
    id: 3, name: "طارق صيانة (فني صيانة)", initials: "ط", 
    email: "technician@axon.com", phone: "0507777777", 
    role: "كاشير", permissions: "فرع الرياض والمستودع العام", 
    lastLogin: "2024-06-20", lastLoginTime: "22:12", status: "active" 
  },
  { 
    id: 4, name: "فيصل شؤون الموظفين (موارد بشرية)", initials: "ف", 
    email: "hr@axon.com", phone: "0504444444", 
    role: "مدير النظام", permissions: "كل الفروع والمستودعات", 
    lastLogin: "2024-06-20", lastLoginTime: "08:00", status: "active" 
  },
  { 
    id: 5, name: "يوسف مراجع (مراجع حسابات)", initials: "ي", 
    email: "auditor@axon.com", phone: "0509999999", 
    role: "محاسب", permissions: "كل الفروع والمستودعات", 
    lastLogin: "2024-06-18", lastLoginTime: "17:14", status: "active" 
  },
];

const ROLES_SUMMARY = [
  { name: "المدير العام", count: 1, icon: <ShieldCheck size={16} /> },
  { name: "مدير النظام", count: 1, icon: <UserCog size={16} /> },
  { name: "أمين المخزن", count: 1, icon: <LockKeyhole size={16} /> },
  { name: "المحاسب المالي", count: 1, icon: <Shield size={16} /> },
  { name: "كاشير", count: 1, icon: <Users size={16} /> },
  { name: "مندوب المبيعات", count: 0, icon: <Users size={16} /> },
  { name: "الموارد البشرية", count: 0, icon: <Users size={16} /> },
  { name: "فني الصيانة", count: 0, icon: <Users size={16} /> },
  { name: "مراجع الحسابات", count: 0, icon: <Users size={16} /> },
];

export default function UsersAndAccountsPage() {
  const [search, setSearch] = useState("");
  const [perPage, setPerPage] = useState(10);

  return (
    <div className="space-y-6 max-w-[1500px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            المستخدمون والحسابات
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            إدارة حسابات الدخول والأدوار الوظيفية وصلاحيات الوصول لكل مستخدم في النظام
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-border text-foreground font-bold hover:bg-bg3 rounded-xl h-11 px-5">
            <Shield className="w-4 h-4 ml-2" />
            إدارة الصلاحيات
          </Button>
          <Button className="bg-red hover:bg-red-hot text-white font-bold rounded-xl h-11 px-5 shadow-md shadow-red/20 transition-all">
            <Plus className="w-4 h-4 ml-2" />
            إضافة مستخدم جديد
          </Button>
        </div>
      </div>

      {/* ── KPIs ────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Users */}
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-2xl font-black text-foreground">5</div>
            <div className="text-sm font-bold text-muted-foreground mt-1">إجمالي المستخدمين</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-red/10 border border-red/20 flex items-center justify-center text-red">
            <Users size={22} />
          </div>
        </div>

        {/* Active Accounts */}
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-2xl font-black text-foreground">5</div>
            <div className="text-sm font-bold text-muted-foreground mt-1">حساب نشط ومفعل</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
            <CheckCircle2 size={22} />
          </div>
        </div>

        {/* Suspended Accounts */}
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-2xl font-black text-foreground">0</div>
            <div className="text-sm font-bold text-muted-foreground mt-1">حساب موقوف</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-gray-500/10 border border-gray-500/20 flex items-center justify-center text-gray-500">
            <Ban size={22} />
          </div>
        </div>

        {/* Available Roles */}
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-2xl font-black text-foreground">9</div>
            <div className="text-sm font-bold text-muted-foreground mt-1">دور وظيفي متاح</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-500">
            <ShieldCheck size={22} />
          </div>
        </div>
      </div>

      {/* ── Current User Banner ─────────────────────────────────────────── */}
      <div className="bg-red rounded-2xl p-5 flex items-center justify-between text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-white/5 skew-x-12 translate-x-10" />
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-xl font-black backdrop-blur-sm border border-white/20">
            أ
          </div>
          <div>
            <div className="text-xs text-white/80 font-bold mb-1">مرحباً بك - أنت مسجل دخول كـ</div>
            <div className="text-lg font-black tracking-wide">المدير العام</div>
          </div>
        </div>
        <div className="relative z-10 text-left">
          <div className="text-xs text-white/80 font-bold mb-1">آخر دخول: 2026-07-01 00:10</div>
          <div className="text-sm font-bold underline decoration-white/30 underline-offset-4 cursor-pointer hover:text-white transition-colors">
            تعديل بيانات حسابي
          </div>
        </div>
      </div>

      {/* ── Users Table ─────────────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        
        {/* Section title */}
        <div className="px-5 pt-5 pb-4 flex items-center justify-between border-b border-border">
          <h2 className="text-sm font-black text-foreground flex items-center gap-2">
            <span className="w-2 h-5 bg-red rounded-full" />
            قائمة المستخدمين
          </h2>
        </div>

        {/* Toolbar */}
        <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-3 bg-bg3/30 border-b border-border">
          <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
            <span>عرض</span>
            <div className="relative">
              <select
                value={perPage}
                onChange={(e) => setPerPage(Number(e.target.value))}
                className="appearance-none bg-white dark:bg-bg3 border border-border rounded-lg px-3 py-1.5 pr-7 text-xs font-bold text-foreground focus:outline-none focus:border-red/50 cursor-pointer transition-colors"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              <ChevronDown size={12} className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            </div>
            <span>سجل</span>
          </div>

          <div className="flex items-center gap-2 bg-white dark:bg-bg3 border border-border rounded-xl px-3 py-2 w-full max-w-xs focus-within:border-red/50 transition-colors">
            <Search size={14} className="text-muted-foreground shrink-0" />
            <input
              type="text"
              placeholder="بحث..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent text-xs font-medium text-foreground placeholder:text-muted-foreground focus:outline-none w-full"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left rtl:text-right">
            <thead className="bg-bg3 text-muted-foreground font-black border-b border-border text-xs">
              <tr>
                <th className="px-6 py-4">المستخدم</th>
                <th className="px-6 py-4">بيانات التواصل</th>
                <th className="px-6 py-4">الدور والصلاحية</th>
                <th className="px-6 py-4 text-center">آخر دخول</th>
                <th className="px-6 py-4 text-center">الحالة</th>
                <th className="px-6 py-4 text-center">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {USERS.map((u) => (
                <tr key={u.id} className="hover:bg-bg3/50 transition-colors group">
                  
                  {/* User */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-red/10 text-red flex items-center justify-center font-black text-sm shrink-0 border border-red/20 group-hover:scale-110 transition-transform">
                        {u.initials}
                      </div>
                      <div>
                        <p className="font-bold text-foreground">{u.name}</p>
                      </div>
                    </div>
                  </td>

                  {/* Contact Info */}
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                        <Mail size={12} className="text-gray-400" />
                        <span dir="ltr" className="text-right">{u.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                        <Phone size={12} className="text-gray-400" />
                        <span dir="ltr">{u.phone}</span>
                      </div>
                    </div>
                  </td>

                  {/* Role & Permissions */}
                  <td className="px-6 py-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5">
                        <Shield size={12} className="text-purple-500" />
                        <span className="text-xs font-bold text-purple-700 dark:text-purple-400">{u.role}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <LockKeyhole size={12} className="text-gray-400" />
                        <span className="text-[11px] font-medium text-muted-foreground">{u.permissions}</span>
                      </div>
                    </div>
                  </td>

                  {/* Last Login */}
                  <td className="px-6 py-4 text-center">
                    <div className="inline-flex flex-col items-center">
                      <span className="text-xs font-bold text-foreground">{u.lastLogin}</span>
                      <span className="text-[10px] font-semibold text-muted-foreground">{u.lastLoginTime}</span>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4 text-center">
                    {u.status === "active" && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-black border bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20">
                        ● نشط
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-center">
                    <button className="p-1.5 rounded-lg text-muted-foreground hover:bg-bg3 hover:text-red transition-all">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-border flex flex-wrap justify-between items-center gap-3 text-xs font-bold text-muted-foreground bg-bg3/30">
          <span>عرض 1 إلى {USERS.length} من أصل {USERS.length} سجل</span>
          <div className="flex gap-1">
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-white dark:hover:bg-bg3 disabled:opacity-40" disabled>السابق</button>
            <button className="px-3 py-1.5 rounded-lg bg-red text-white shadow-sm">1</button>
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-white dark:hover:bg-bg3 disabled:opacity-40" disabled>التالي</button>
          </div>
        </div>
      </div>

      {/* ── Roles Summary ───────────────────────────────────────────────── */}
      <div>
        <h3 className="text-sm font-black text-foreground flex items-center gap-2 mb-4">
          <span className="w-1.5 h-4 bg-gray-300 dark:bg-gray-600 rounded-full" />
          ملخص توزيع المستخدمين على الأدوار
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {ROLES_SUMMARY.map((r, i) => (
            <div key={i} className="bg-card border border-border rounded-xl p-3 shadow-sm flex items-center justify-between group hover:border-red/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-all ${r.count > 0 ? 'bg-red/10 text-red border-red/20 group-hover:bg-red/20' : 'bg-gray-100 dark:bg-gray-800 text-gray-400 border-transparent'}`}>
                  {r.icon}
                </div>
                <div>
                  <div className="text-xs font-bold text-foreground">{r.name}</div>
                  <div className="text-[10px] font-semibold text-muted-foreground">{r.count} مستخدم</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
