"use client";

import { useState } from "react";
import {
  Plus, Search, Truck, Wallet, CheckCircle2,
  Edit, Trash2, Eye, FileSpreadsheet, Printer, FileText,
  ChevronLeft, ChevronRight, Mail, Phone, XCircle, Building2, User
} from "lucide-react";

const SUPPLIERS = [
  {
    id: 1,
    name: "الشركة النيلية المتكاملة للمقاولات الكهربائية",
    company: "داج سبيرس - ش.ذ.م.م",
    phone: "01541223456",
    email: "technisource@example.com",
    defaultBalance: 0.00,
    currentBalance: 120_976.50,
    status: "نشط",
  },
  {
    id: 2,
    name: "مؤسسة الرياض لتوريد الآلات المرفاية",
    company: "كاميرات بعد الاتجسور",
    phone: "01505123456",
    email: "cameras.rout@example.com",
    defaultBalance: 0.00,
    currentBalance: 283_823.50,
    status: "نشط",
  },
  {
    id: 3,
    name: "شركة الدلتا للمواد الغذائية",
    company: "الدلتا للتجارة والتوريد",
    phone: "01098765432",
    email: "delta.trade@example.com",
    defaultBalance: 0.00,
    currentBalance: 58_450.00,
    status: "نشط",
  },
  {
    id: 4,
    name: "مصنع الأهرام للأثاث المكتبي",
    company: "الأهرام للصناعات الخشبية",
    phone: "01234567890",
    email: "ahram.furniture@example.com",
    defaultBalance: 0.00,
    currentBalance: 41_550.00,
    status: "غير نشط",
  },
];

export default function SuppliersPage() {
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const totalSuppliers = SUPPLIERS.length;
  const activeCount    = SUPPLIERS.filter(s => s.status === "نشط").length;
  const totalOwed      = SUPPLIERS.reduce((s, sup) => s + sup.currentBalance, 0);

  const filtered = SUPPLIERS.filter(s =>
    search === "" ||
    s.name.includes(search) ||
    s.company.includes(search) ||
    s.phone.includes(search) ||
    s.email.includes(search)
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500" dir="rtl">

      {/* Header */}
      <div className="flex items-center justify-between">
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white text-xs font-black rounded-xl transition-colors shadow-md shadow-primary/20"
        >
          <Plus size={15} />
          إضافة مورد جديد
        </button>
        <div className="text-right">
          <h1 className="text-2xl font-black text-foreground">إدارة الموردين</h1>
          <p className="text-sm text-muted-foreground font-semibold mt-1">
            عرض وإدارة حسابات الموردين والمناقشات والعمليات المستحقة والعمليات الحديثة يومياً
          </p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <Truck size={24} />
          </div>
          <div className="text-right flex-1">
            <p className="text-xs font-bold text-muted-foreground">إجمالي الموردين</p>
            <p className="text-2xl font-black text-foreground">{totalSuppliers}</p>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <CheckCircle2 size={24} />
          </div>
          <div className="text-right flex-1">
            <p className="text-xs font-bold text-muted-foreground">الموردون النشطون</p>
            <p className="text-2xl font-black text-foreground">{activeCount}</p>
          </div>
        </div>

        <div className="bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20 rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
            <Wallet size={24} />
          </div>
          <div className="text-right flex-1">
            <p className="text-xs font-bold text-amber-600">الخانة المستحقة للموردين</p>
            <p className="text-xl font-black text-amber-600">
              {totalOwed.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م
            </p>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">

        {/* Toolbar */}
        <div className="p-4 border-b border-border flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            {[
              { label: "طباعة",  icon: <Printer size={13} /> },
              { label: "PDF",    icon: <FileText size={13} />,        cls: "text-red-500"     },
              { label: "Excel",  icon: <FileSpreadsheet size={13} />, cls: "text-primary" },
              { label: "سحب",   icon: <FileText size={13} /> },
            ].map((btn, i) => (
              <button
                key={i}
                className={`flex items-center gap-1.5 px-3 py-1.5 border border-border rounded-lg text-xs font-bold hover:bg-bg3 transition-colors ${btn.cls || "text-muted-foreground"}`}
              >
                {btn.icon} {btn.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="البحث السريع..."
                className="bg-bg3/50 border border-border rounded-xl py-2 pl-4 pr-9 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-right w-48"
              />
            </div>
            <select className="bg-bg3/50 border border-border rounded-xl px-3 py-2 text-xs font-bold text-foreground focus:outline-none text-right">
              <option>عرض</option>
              <option>10</option>
              <option>25</option>
              <option>50</option>
            </select>
            <select className="bg-bg3/50 border border-border rounded-xl px-3 py-2 text-xs font-bold text-foreground focus:outline-none text-right">
              <option>سجلات</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead className="bg-bg3/50 border-b border-border">
              <tr>
                {[
                  "المورد",
                  "الشركة",
                  "رقم الهاتف",
                  "البريد الإلكتروني",
                  "الرصيد الافتراضي",
                  "الرصيد العملي",
                  "الحالة",
                  "العمليات",
                ].map(h => (
                  <th key={h} className="px-4 py-3 text-[11px] font-black text-muted-foreground uppercase tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-muted-foreground text-sm font-semibold">
                    لا توجد بيانات متاحة في هذا الجدول
                  </td>
                </tr>
              ) : (
                filtered.map(s => (
                  <tr key={s.id} className="hover:bg-bg3/30 transition-colors">
                    <td className="px-4 py-3 font-bold text-foreground max-w-[200px] truncate">{s.name}</td>
                    <td className="px-4 py-3 text-muted-foreground text-xs max-w-[160px] truncate">{s.company}</td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground" dir="ltr">
                      <div className="flex items-center gap-1 justify-end">
                        <Phone size={11} className="text-muted-foreground/60" />
                        {s.phone}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground" dir="ltr">
                      <div className="flex items-center gap-1 justify-end">
                        <Mail size={11} className="text-muted-foreground/60" />
                        {s.email}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-bold text-foreground">
                      {s.defaultBalance.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 font-black text-primary">
                      {s.currentBalance.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-[11px] font-black px-3 py-1 rounded-full border ${
                        s.status === "نشط"
                          ? "text-primary bg-primary/10 border-primary/20"
                          : "text-gray-500 bg-gray-500/10 border-gray-500/20"
                      }`}>
                        {s.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-colors" title="عرض">
                          <Eye size={13} />
                        </button>
                        <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-amber-500/10 hover:text-amber-500 flex items-center justify-center transition-colors" title="تعديل">
                          <Edit size={13} />
                        </button>
                        <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-red/10 hover:text-red flex items-center justify-center transition-colors" title="حذف">
                          <Trash2 size={13} />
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
        <div className="p-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground font-semibold">
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-bg3">
              <ChevronRight size={14} />
            </button>
            <span className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-black">1</span>
            <button className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-bg3">
              <ChevronLeft size={14} />
            </button>
          </div>
          <span>عرض من 1 إلى {filtered.length} من أصل {SUPPLIERS.length} سجل</span>
        </div>
      </div>

      {/* Add Supplier Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200" dir="rtl">
          <div className="bg-card w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-border flex items-center justify-between bg-bg3/30">
              <h2 className="text-xl font-black text-foreground flex items-center gap-2">
                <Truck size={20} className="text-primary" />
                إضافة مورد جديد
              </h2>
              <button 
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-lg bg-bg3 hover:bg-red-500/10 hover:text-red-500 flex items-center justify-center transition-colors"
              >
                <XCircle size={18} />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5"><User size={14} /> اسم المورد <span className="text-red-500">*</span></label>
                  <input type="text" className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="مثال: شركة النيل" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5"><Building2 size={14} /> الشركة / المؤسسة</label>
                  <input type="text" className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="اسم الشركة كاملاً" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5"><Phone size={14} /> رقم الهاتف</label>
                  <input type="text" className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="05xxxxxxxx" dir="ltr" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5"><Mail size={14} /> البريد الإلكتروني</label>
                  <input type="email" className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="email@example.com" dir="ltr" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">الرقم الضريبي</label>
                  <input type="text" className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="300xxxxxxxxx" dir="ltr" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">التصنيف</label>
                  <select className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50">
                    <option>مورد محلي</option>
                    <option>مورد دولي</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">الرصيد الافتتاحي</label>
                  <input type="number" className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="0.00" />
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-border bg-bg3/30 flex items-center justify-end gap-3">
              <button 
                onClick={() => setShowModal(false)}
                className="px-6 py-2.5 border border-border bg-white dark:bg-zinc-800 hover:bg-bg3 text-foreground text-sm font-bold rounded-xl transition-colors"
              >
                إلغاء
              </button>
              <button 
                onClick={() => {
                  alert("تم إضافة المورد بنجاح (محاكاة)");
                  setShowModal(false);
                }}
                className="px-6 py-2.5 bg-primary hover:bg-primary/90 text-white text-sm font-black rounded-xl transition-colors shadow-md shadow-primary/20"
              >
                حفظ المورد
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
