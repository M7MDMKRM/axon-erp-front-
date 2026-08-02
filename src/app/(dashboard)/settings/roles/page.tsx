"use client";

import { useState } from "react";
import {
  Shield, Plus, Users, Search, ChevronDown,
  Settings, Key, Folder, Edit, Trash2, Check,
  AlertCircle, ShieldCheck, UserCog, LockKeyhole,
  Briefcase, Wrench, Eye, Calculator, ShoppingCart
} from "lucide-react";
import { Button } from "@/components/ui/button";

// ── Types ────────────────────────────────────────────────────────────────────
interface Role {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  icon: any;
  usersCount: number;
  permissionsCount: number;
  totalPermissions: number;
  color: string;
  isSystem?: boolean;
}

interface MatrixModule {
  name: string;
  total: number;
  roles: Record<string, number>; // roleId -> granted permissions count
}

// ── Mock Data ─────────────────────────────────────────────────────────────────
const ROLES: Role[] = [
  { id: "r1", name: "المدير العام", nameEn: "ADMIN", description: "صلاحيات كاملة للتحكم في النظام", icon: <ShieldCheck size={20} />, usersCount: 2, permissionsCount: 169, totalPermissions: 169, color: "text-red border-red bg-red/10", isSystem: true },
  { id: "r2", name: "مدير النظام", nameEn: "MANAGER", description: "جميع الصلاحيات عدا إدارة المستخدمين", icon: <UserCog size={20} />, usersCount: 1, permissionsCount: 133, totalPermissions: 169, color: "text-purple-500 border-purple-500 bg-purple-500/10" },
  { id: "r3", name: "كاشير", nameEn: "CASHIER", description: "صلاحيات نقطة البيع والتقارير الخاصة بالمبيعات", icon: <ShoppingCart size={20} />, usersCount: 1, permissionsCount: 17, totalPermissions: 169, color: "text-orange-500 border-orange-500 bg-orange-500/10" },
  { id: "r4", name: "محاسب", nameEn: "ACCOUNTANT", description: "الحسابات والتقارير المالية والمصروفات والتسويات", icon: <Calculator size={20} />, usersCount: 1, permissionsCount: 43, totalPermissions: 169, color: "text-blue-500 border-blue-500 bg-blue-500/10" },
  { id: "r5", name: "أمين مخزن", nameEn: "STOREKEEPER", description: "إدارة المخزون والمستودعات والتحويلات والتسويات", icon: <LockKeyhole size={20} />, usersCount: 0, permissionsCount: 27, totalPermissions: 169, color: "text-emerald-500 border-emerald-500 bg-emerald-500/10" },
  { id: "r6", name: "موظف الموارد البشرية", nameEn: "HR", description: "مدير شؤون الموظفين والحضور والاجازات والرواتب", icon: <Briefcase size={20} />, usersCount: 0, permissionsCount: 23, totalPermissions: 169, color: "text-teal-500 border-teal-500 bg-teal-500/10" },
  { id: "r7", name: "مندوب المبيعات", nameEn: "SALESMAN", description: "يدير المبيعات والعملاء وعروض الأسعار", icon: <Users size={20} />, usersCount: 0, permissionsCount: 18, totalPermissions: 169, color: "text-indigo-500 border-indigo-500 bg-indigo-500/10" },
  { id: "r8", name: "في الصيانة", nameEn: "TECHNICIAN", description: "يدير أوامر الصيانة والتشخيص الفني", icon: <Wrench size={20} />, usersCount: 0, permissionsCount: 8, totalPermissions: 169, color: "text-yellow-600 border-yellow-600 bg-yellow-600/10" },
  { id: "r9", name: "مراجع / قراءة فقط", nameEn: "VIEWER", description: "صلاحية عرض وقراءة جميع الأقسام فقط", icon: <Eye size={20} />, usersCount: 0, permissionsCount: 30, totalPermissions: 169, color: "text-gray-500 border-gray-500 bg-gray-500/10" },
];

const MATRIX: MatrixModule[] = [
  { name: "PRODUCTS", total: 6, roles: { r1: 6, r2: 6, r3: 1, r4: 0, r5: 4, r6: 0, r7: 1, r8: 1, r9: 1 } },
  { name: "CATEGORIES", total: 4, roles: { r1: 4, r2: 4, r3: 0, r4: 0, r5: 3, r6: 0, r7: 0, r8: 0, r9: 1 } },
  { name: "INVENTORY", total: 8, roles: { r1: 8, r2: 8, r3: 1, r4: 0, r5: 8, r6: 0, r7: 0, r8: 2, r9: 1 } },
  { name: "WAREHOUSES", total: 5, roles: { r1: 5, r2: 5, r3: 0, r4: 0, r5: 5, r6: 0, r7: 0, r8: 0, r9: 1 } },
  { name: "SUPPLIERS", total: 6, roles: { r1: 6, r2: 6, r3: 0, r4: 3, r5: 1, r6: 0, r7: 0, r8: 0, r9: 1 } },
  { name: "PURCHASES", total: 6, roles: { r1: 6, r2: 6, r3: 0, r4: 3, r5: 2, r6: 0, r7: 0, r8: 0, r9: 1 } },
  { name: "CUSTOMERS", total: 6, roles: { r1: 6, r2: 6, r3: 2, r4: 0, r5: 0, r6: 0, r7: 3, r8: 1, r9: 1 } },
  { name: "SALES", total: 6, roles: { r1: 6, r2: 6, r3: 2, r4: 3, r5: 0, r6: 0, r7: 3, r8: 0, r9: 1 } },
  { name: "POS", total: 4, roles: { r1: 4, r2: 4, r3: 4, r4: 0, r5: 0, r6: 0, r7: 2, r8: 0, r9: 1 } },
  { name: "ACCOUNTING", total: 8, roles: { r1: 8, r2: 8, r3: 0, r4: 8, r5: 0, r6: 0, r7: 0, r8: 0, r9: 1 } },
  { name: "REPORTS", total: 5, roles: { r1: 5, r2: 5, r3: 3, r4: 5, r5: 1, r6: 1, r7: 0, r8: 0, r9: 1 } },
  { name: "SETTINGS", total: 8, roles: { r1: 8, r2: 8, r3: 0, r4: 1, r5: 0, r6: 1, r7: 0, r8: 0, r9: 1 } },
  { name: "USERS", total: 5, roles: { r1: 5, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0 } },
  { name: "EMPLOYEES", total: 6, roles: { r1: 6, r2: 4, r3: 0, r4: 1, r5: 0, r6: 4, r7: 0, r8: 0, r9: 1 } },
];

// ── Components ────────────────────────────────────────────────────────────────
function ProgressBar({ value, total, colorClass }: { value: number, total: number, colorClass: string }) {
  const percentage = Math.round((value / total) * 100);
  return (
    <div className="w-full">
      <div className="flex justify-between text-[10px] font-bold mb-1.5">
        <span className="text-muted-foreground">{percentage}%</span>
        <span className="text-foreground">{value} <span className="text-muted-foreground font-normal">من {total} صلاحية مفعلة</span></span>
      </div>
      <div className="h-1.5 w-full bg-bg3 rounded-full overflow-hidden">
        <div 
          className={`h-full ${percentage === 100 ? 'bg-red' : 'bg-foreground'} rounded-full`} 
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

function MatrixCell({ granted, total }: { granted: number, total: number }) {
  if (granted === 0) return <span className="text-gray-300 dark:text-gray-600 font-bold">-</span>;
  if (granted === total) return <div className="w-5 h-5 rounded-full bg-red/10 text-red flex items-center justify-center mx-auto border border-red/20"><Check size={12} strokeWidth={3} /></div>;
  return <span className="text-xs font-black text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">{granted}/{total}</span>;
}

export default function RolesPage() {
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            الأدوار والصلاحيات
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            إدارة مجموعات المستخدمين وتحديد مستويات الوصول ومصفوفة الصلاحيات التفصيلية لكل دور وظيفي
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-border text-foreground font-bold hover:bg-bg3 rounded-xl h-11 px-5">
            <Users className="w-4 h-4 ml-2" />
            إدارة المستخدمين
          </Button>
          <Button className="bg-red hover:bg-red-hot text-white font-bold rounded-xl h-11 px-5 shadow-md shadow-red/20 transition-all">
            <Plus className="w-4 h-4 ml-2" />
            إضافة دور جديد
          </Button>
        </div>
      </div>

      {/* ── Toolbar & KPIs ──────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-2 bg-card border border-border rounded-xl p-1 shadow-sm">
          <div className="flex items-center gap-2 bg-bg3 rounded-lg px-3 py-2 w-64 focus-within:ring-1 focus-within:ring-red/50 transition-all">
            <Search size={14} className="text-muted-foreground shrink-0" />
            <input
              type="text"
              placeholder="بحث سريع..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent text-xs font-medium text-foreground placeholder:text-muted-foreground focus:outline-none w-full"
            />
          </div>
          <Button variant="ghost" className="text-xs font-bold h-9">من تاريخ</Button>
          <Button variant="ghost" className="text-xs font-bold h-9">إلى تاريخ</Button>
          <Button variant="outline" className="text-xs font-bold h-9 bg-bg3 border-border gap-2">
            <Settings size={14} /> تصفية سريعة
          </Button>
        </div>

        <div className="flex gap-4">
          <div className="bg-card border border-border rounded-xl px-6 py-3 flex items-center gap-4 shadow-sm min-w-[200px] justify-between">
            <div>
              <div className="text-2xl font-black">9</div>
              <div className="text-[11px] font-bold text-muted-foreground">دور وظيفي</div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 text-purple-500 flex items-center justify-center">
              <Shield size={20} />
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl px-6 py-3 flex items-center gap-4 shadow-sm min-w-[200px] justify-between">
            <div>
              <div className="text-2xl font-black">169</div>
              <div className="text-[11px] font-bold text-muted-foreground">صلاحية في النظام</div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
              <Key size={20} />
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl px-6 py-3 flex items-center gap-4 shadow-sm min-w-[200px] justify-between">
            <div>
              <div className="text-2xl font-black">30</div>
              <div className="text-[11px] font-bold text-muted-foreground">قسم وظيفي</div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center">
              <Folder size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* ── Roles Grid ──────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {ROLES.map((role) => (
          <div key={role.id} className="bg-card border border-border rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            {/* Top Row: Info */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-base font-black text-foreground">{role.name}</h3>
                  <span className="text-[9px] font-black text-red bg-red/10 px-1.5 py-0.5 rounded tracking-wider uppercase border border-red/20">{role.nameEn}</span>
                </div>
                <p className="text-[11px] text-muted-foreground font-medium">{role.description}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${role.color}`}>
                {role.icon}
              </div>
            </div>

            {/* Middle: Progress Bar & Users */}
            <div className="flex items-end gap-6 mb-6">
              <div className="flex-1">
                <div className="text-[10px] font-bold text-muted-foreground mb-2 flex items-center gap-1.5">
                  <ShieldCheck size={12} /> مستوى الصلاحيات
                </div>
                <ProgressBar value={role.permissionsCount} total={role.totalPermissions} colorClass={role.color} />
              </div>
              <div className="text-center shrink-0 border-r border-border pr-6">
                <div className="text-xl font-black text-foreground">{role.usersCount}</div>
                <div className="text-[10px] font-bold text-muted-foreground">مستخدم</div>
              </div>
            </div>

            {/* Bottom: Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-border">
              <Button variant="outline" className="h-8 text-xs font-bold text-red border-red/20 bg-red/5 hover:bg-red/10 gap-1.5 rounded-lg">
                <ShieldCheck size={14} /> الصلاحيات
              </Button>
              <div className="flex items-center gap-1">
                <button className="p-1.5 rounded-md text-muted-foreground hover:bg-bg3 hover:text-foreground transition-colors" title="تعديل">
                  <Edit size={14} />
                </button>
                {!role.isSystem && (
                  <button className="p-1.5 rounded-md text-muted-foreground hover:bg-red/10 hover:text-red transition-colors" title="حذف">
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Permissions Matrix ──────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden mt-8">
        <div className="px-6 pt-6 pb-4 border-b border-border flex items-center justify-between">
          <div>
            <h2 className="text-sm font-black text-foreground flex items-center gap-2">
              <span className="w-2 h-5 bg-red rounded-full" />
              مصفوفة الصلاحيات الشاملة
            </h2>
            <p className="text-xs text-muted-foreground mt-1.5 font-medium">نظرة سريعة على توزيع الصلاحيات عبر جميع الأدوار والأقسام</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-bg3 flex items-center justify-center text-muted-foreground border border-border">
            <Settings size={18} />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left rtl:text-right">
            <thead className="bg-bg3/50 text-muted-foreground font-black border-b border-border text-[10px] uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 whitespace-nowrap">القسم / الوحدة</th>
                {ROLES.map(r => (
                  <th key={r.id} className="px-3 py-4 text-center whitespace-nowrap">{r.name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {MATRIX.map((mod, idx) => (
                <tr key={idx} className="hover:bg-bg3/30 transition-colors">
                  <td className="px-6 py-3 font-bold text-foreground flex items-center gap-2 text-xs">
                    <Folder size={14} className="text-muted-foreground" />
                    {mod.name}
                    <span className="text-[9px] text-muted-foreground font-medium ml-2">({mod.total} صلاحية)</span>
                  </td>
                  {ROLES.map(r => (
                    <td key={r.id} className="px-3 py-3 text-center">
                      <MatrixCell granted={mod.roles[r.id]} total={mod.total} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
