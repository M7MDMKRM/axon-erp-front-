"use client";

import { useState } from "react";
import {
  Plus, Search, Users, Wallet, TrendingUp,
  Edit, Trash2, Eye, FileSpreadsheet, Printer, FileText,
  ChevronLeft, ChevronRight, Phone, Building2, CheckCircle2, XCircle
} from "lucide-react";

const CUSTOMERS = [
  {
    id: 1, name: "شركة المكانكوبيترلف المصنوعة", company: "المكانكوبيترلف المصنوعة", phone: "01021223456",
    creditLimit: 76000.38, defaultBalance: 0.00, currentBalance: 41160.06, status: "نشط",
  },
  {
    id: 2, name: "عبد الله بن محمد الدوسري", company: "مكتب الدوسري الاستثماري", phone: "01021223456",
    creditLimit: 10000.00, defaultBalance: 0.00, currentBalance: 47606.35, status: "نشط",
  },
  {
    id: 3, name: "عميل نقدي عام", company: "عمليات نقدي العامة", phone: "0557223456",
    creditLimit: 0.00, defaultBalance: 0.00, currentBalance: 155873.30, status: "نشط",
  },
];

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const totalBalance = CUSTOMERS.reduce((s, c) => s + c.currentBalance, 0);
  const activeCount = CUSTOMERS.filter(c => c.status === "نشط").length;

  const filtered = CUSTOMERS.filter(c =>
    search === "" || c.name.includes(search) || c.company.includes(search) || c.phone.includes(search)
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
          إضافة عميل جديد
        </button>
        <div className="text-right">
          <h1 className="text-2xl font-black text-foreground">إدارة العملاء</h1>
          <p className="text-sm text-muted-foreground font-semibold mt-1">
            عرض وإدارة بيانات العملاء وتتبع المعاملات وأرصدة الديون والمبالغ المستحقة عليهم
          </p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <Users size={24} />
          </div>
          <div className="text-right flex-1">
            <p className="text-xs font-bold text-muted-foreground">إجمالي العملاء</p>
            <p className="text-2xl font-black text-foreground">{CUSTOMERS.length}</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <CheckCircle2 size={24} />
          </div>
          <div className="text-right flex-1">
            <p className="text-xs font-bold text-muted-foreground">العملاء النشطون</p>
            <p className="text-2xl font-black text-foreground">{activeCount}</p>
          </div>
        </div>
        <div className="bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20 rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
            <Wallet size={24} />
          </div>
          <div className="text-right flex-1">
            <p className="text-xs font-bold text-amber-600">إجمالي ديون العملاء</p>
            <p className="text-xl font-black text-amber-600">
              {totalBalance.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م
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
              { label: "طباعة", icon: <Printer size={13} /> },
              { label: "PDF", icon: <FileText size={13} />, className: "text-red" },
              { label: "Excel", icon: <FileSpreadsheet size={13} />, className: "text-emerald-600" },
              { label: "نسخ", icon: <Eye size={13} /> },
            ].map((btn) => (
              <button key={btn.label} className={`flex items-center gap-1.5 px-3 py-1.5 border border-border rounded-lg text-xs font-bold hover:bg-bg3 transition-colors ${btn.className || "text-muted-foreground"}`}>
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
                {["العميل", "الشركة", "رقم الهاتف", "الحد الائتماني", "الرصيد الافتراضي", "الرصيد المعتمد", "الحالة", "العمليات"].map(h => (
                  <th key={h} className="px-4 py-3 text-[11px] font-black text-muted-foreground uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(c => (
                <tr key={c.id} className="hover:bg-bg3/30 transition-colors">
                  <td className="px-4 py-3 font-bold text-foreground">{c.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.company}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground" dir="ltr">{c.phone}</td>
                  <td className="px-4 py-3 font-bold text-red">{c.creditLimit.toFixed(2)} ج.م</td>
                  <td className="px-4 py-3 font-bold text-foreground">{c.defaultBalance.toFixed(2)}</td>
                  <td className="px-4 py-3 font-black text-primary">{c.currentBalance.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م</td>
                  <td className="px-4 py-3">
                    <span className="text-[11px] font-black text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
                      {c.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-blue-500/10 hover:text-blue-500 flex items-center justify-center transition-colors">
                        <Eye size={13} />
                      </button>
                      <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-amber-500/10 hover:text-amber-500 flex items-center justify-center transition-colors">
                        <Edit size={13} />
                      </button>
                      <button className="w-7 h-7 rounded-lg bg-bg3 hover:bg-red/10 hover:text-red flex items-center justify-center transition-colors">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground font-semibold">
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-bg3"><ChevronRight size={14} /></button>
            <span className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-black">1</span>
            <button className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-bg3"><ChevronLeft size={14} /></button>
          </div>
          <span>عرض من 1 إلى {filtered.length} من أصل {CUSTOMERS.length} سجل</span>
        </div>
      </div>

      {/* Add Customer Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200" dir="rtl">
          <div className="bg-card w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-border flex items-center justify-between bg-bg3/30">
              <h2 className="text-xl font-black text-foreground flex items-center gap-2">
                <Users size={20} className="text-primary" />
                إضافة عميل جديد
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
                  <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">الاسم / الشركة <span className="text-red-500">*</span></label>
                  <input type="text" className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="مثال: شركة الأفق" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5"><Phone size={14} /> رقم الهاتف</label>
                  <input type="text" className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="05xxxxxxxx" dir="ltr" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">الرقم الضريبي</label>
                  <input type="text" className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="300xxxxxxxxx" dir="ltr" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5"><Building2 size={14} /> العنوان</label>
                  <input type="text" className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="المدينة، الحي، الشارع" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">الحد الائتماني</label>
                  <input type="number" className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="0.00" />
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
                  alert("تم إضافة العميل بنجاح (محاكاة)");
                  setShowModal(false);
                }}
                className="px-6 py-2.5 bg-primary hover:bg-primary/90 text-white text-sm font-black rounded-xl transition-colors shadow-md shadow-primary/20"
              >
                حفظ العميل
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
