"use client";

import { useState } from "react";
import {
  Building2, Building, Receipt, FileText, Upload,
  Save, Landmark, DollarSign, Calculator, QrCode,
  Users, Calendar, Clock, RefreshCcw, Terminal,
  Database, AlertTriangle, ShieldAlert
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GeneralSettingsPage() {
  return (
    <div className="space-y-8 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            إعدادات النظام
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            ضبط تهيئة الشركة، العملات الافتراضية، والبيانات التوقيعية للفواتير والسندات المالية
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button className="bg-red hover:bg-red-hot text-white font-bold rounded-xl h-11 px-8 shadow-md shadow-red/20 transition-all text-sm gap-2">
            <Save size={16} />
            حفظ كافة الإعدادات
          </Button>
        </div>
      </div>

      {/* ── 1. Company Profile ─────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm p-6 space-y-6">
        <h2 className="text-sm font-black text-foreground flex items-center gap-2 pb-4 border-b border-border">
          <Building2 size={18} className="text-red" />
          الملف التعريفي للمؤسسة والشركة
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Logo Upload */}
          <div className="col-span-1">
            <div className="text-xs font-bold text-muted-foreground mb-3 text-center">شعار الشركة (اللوجو)</div>
            <div className="border-2 border-dashed border-border rounded-2xl p-6 flex flex-col items-center justify-center gap-4 bg-bg3/50 hover:bg-bg3 transition-colors cursor-pointer group h-[200px]">
              <div className="w-16 h-16 bg-white dark:bg-bg2 border border-border rounded-2xl shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform">
                <Building size={24} className="text-muted-foreground/50" />
              </div>
              <div className="text-center">
                <Button size="sm" variant="outline" className="h-8 text-xs font-bold text-red border-red/20 bg-red/5 hover:bg-red/10 gap-1.5 rounded-lg w-full mb-2">
                  <Upload size={14} /> اختار الشعار
                </Button>
                <div className="text-[10px] text-muted-foreground">صيغة PNG, JPG، بحد أقصى 2MB</div>
              </div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="col-span-1 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs font-bold text-foreground">اسم المؤسسة / الشركة <span className="text-red">*</span></label>
              <input type="text" defaultValue="الفارس للتوريدات العمومية" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors" />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-foreground">الرقم الضريبي (الرقم الموحد) <span className="text-red">*</span></label>
              <input type="text" defaultValue="300057987454" dir="ltr" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground text-right focus:outline-none focus:border-red/50 transition-colors" />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-foreground">الهاتف الجوال / الاتصال</label>
              <input type="text" defaultValue="01200632505" dir="ltr" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground text-right focus:outline-none focus:border-red/50 transition-colors" />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-foreground">البريد الإلكتروني</label>
              <input type="email" defaultValue="info@alfares.net" dir="ltr" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground text-right focus:outline-none focus:border-red/50 transition-colors" />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-foreground">الموقع الإلكتروني</label>
              <input type="url" defaultValue="https://alfares.net/" dir="ltr" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground text-right focus:outline-none focus:border-red/50 transition-colors" />
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs font-bold text-foreground">العنوان والمقر الرئيسي</label>
              <input type="text" defaultValue="القاهرة، مصر" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors" />
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. Default Bank Account ─────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm p-6 space-y-6">
        <h2 className="text-sm font-black text-foreground flex items-center gap-2 pb-4 border-b border-border">
          <Landmark size={18} className="text-red" />
          الحساب البنكي الافتراضي وشروط الفواتير
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">اسم البنك الافتراضي</label>
            <input type="text" defaultValue="البنك الأهلي" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">رقم الحساب البنكي</label>
            <input type="text" defaultValue="000000" dir="ltr" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground text-right focus:outline-none focus:border-red/50 transition-colors" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">رقم الآيبان (IBAN)</label>
            <input type="text" defaultValue="0000" dir="ltr" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground text-right focus:outline-none focus:border-red/50 transition-colors" />
          </div>

          <div className="space-y-1.5 md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-foreground">ملاحظات تذييل الفاتورة الافتراضية</label>
              <textarea 
                defaultValue="مثال: شكراً لتعاملكم معنا، يرجى سداد الفاتورة خلال 14 يوماً."
                className="w-full bg-bg3 border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors h-24 resize-none"
              ></textarea>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-foreground">شروط وأحكام الفاتورة الافتراضية (سياساتكم)</label>
              <textarea 
                defaultValue="مثال: البضاعة المباعة لا ترد ولا تستبدل بعد 5 أيام."
                className="w-full bg-bg3 border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors h-24 resize-none"
              ></textarea>
            </div>
          </div>
        </div>
      </div>

      {/* ── 3. Financial Settings ───────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm p-6 space-y-6">
        <h2 className="text-sm font-black text-foreground flex items-center gap-2 pb-4 border-b border-border">
          <DollarSign size={18} className="text-red" />
          الإعدادات المالية والبيانات
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">رمز العملة (ج.م, SAR)</label>
            <input type="text" defaultValue="ج.م" dir="ltr" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground text-right focus:outline-none focus:border-red/50 transition-colors" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">عدد الخانات العشرية</label>
            <select className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors">
              <option>رقمين عشريين (مثال: 152,450.00)</option>
              <option>ثلاثة أرقام عشرية</option>
              <option>بدون أرقام عشرية</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">بادئة فواتير المبيعات</label>
            <input type="text" defaultValue="INV" dir="ltr" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground text-right focus:outline-none focus:border-red/50 transition-colors" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">بادئة فواتير الشراء</label>
            <input type="text" defaultValue="PUR" dir="ltr" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground text-right focus:outline-none focus:border-red/50 transition-colors" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">بادئة المصروفات</label>
            <input type="text" defaultValue="EXP" dir="ltr" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground text-right focus:outline-none focus:border-red/50 transition-colors" />
          </div>
        </div>
      </div>

      {/* ── 4. VAT Settings ───────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm p-6 space-y-6">
        <h2 className="text-sm font-black text-foreground flex items-center gap-2 pb-4 border-b border-border">
          <Calculator size={18} className="text-red" />
          إعدادات ضريبة القيمة المضافة (VAT)
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">تفعيل نظام الضريبة بالقيمة المضافة</label>
            <select className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors">
              <option>تفعيل الضريبة</option>
              <option>تعطيل الضريبة</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">نسبة الضريبة الافتراضية للمنتجات</label>
            <select className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors">
              <option>لا يوجد ضريبة افتراضية</option>
              <option>15%</option>
              <option>14%</option>
              <option>5%</option>
            </select>
          </div>
        </div>
      </div>

      {/* ── 5. Barcode & QR ────────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm p-6 space-y-6">
        <h2 className="text-sm font-black text-foreground flex items-center gap-2 pb-4 border-b border-border">
          <QrCode size={18} className="text-red" />
          إعدادات الباركود ورمز QR Code
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">نوع الترميز الافتراضي</label>
            <select className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors">
              <option>Code 128 (قياسي)</option>
              <option>EAN-13</option>
              <option>UPC-A</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">التوليد التلقائي للباركود</label>
            <select className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors">
              <option>تفعيل وتوليد للأصناف تلقائياً</option>
              <option>يدوي فقط</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">البادئة الرقمية للباركود الداخلي</label>
            <input type="text" defaultValue="565116" dir="ltr" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground text-right focus:outline-none focus:border-red/50 transition-colors" />
          </div>
        </div>
      </div>

      {/* ── 6. HR & Payroll ───────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm p-6 space-y-6">
        <h2 className="text-sm font-black text-foreground flex items-center gap-2 pb-4 border-b border-border">
          <Users size={18} className="text-red" />
          إعدادات شؤون الموظفين ومسيرات الرواتب (HRM)
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">نسبة التأمينات الاجتماعية على الموظف (%)</label>
            <input type="text" defaultValue="11" dir="ltr" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground text-right focus:outline-none focus:border-red/50 transition-colors" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">نسبة التأمينات الاجتماعية للشركة (%)</label>
            <input type="text" defaultValue="18.75" dir="ltr" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground text-right focus:outline-none focus:border-red/50 transition-colors" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">نسبة ضريبة كسب العمل التصاعدية (%)</label>
            <input type="text" defaultValue="5" dir="ltr" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground text-right focus:outline-none focus:border-red/50 transition-colors" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">ساعات العمل اليومية القانونية</label>
            <input type="text" defaultValue="8" dir="ltr" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground text-right focus:outline-none focus:border-red/50 transition-colors" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">رصيد الإجازات السنوية الافتراضي (يوم)</label>
            <input type="text" defaultValue="21" dir="ltr" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground text-right focus:outline-none focus:border-red/50 transition-colors" />
          </div>
        </div>
      </div>

      {/* ── 7. Cron Jobs ────────────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm p-6 space-y-6">
        <h2 className="text-sm font-black text-foreground flex items-center gap-2 pb-4 border-b border-border">
          <RefreshCcw size={18} className="text-red" />
          المهام المجدولة والتشغيل التلقائي (Cron Jobs)
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">نظام المهام المجدولة</label>
            <select className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors">
              <option>مفعل وتلقائي</option>
              <option>معطل</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">المفتاح السري لتشغيل الويب</label>
            <div className="flex gap-2">
              <input type="text" defaultValue="cron_x9vr24GEKcFey1idexQ" dir="ltr" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground text-right focus:outline-none focus:border-red/50 transition-colors flex-1" />
              <Button variant="outline" className="shrink-0 rounded-xl px-3 border-border hover:bg-bg3"><RefreshCcw size={14} /></Button>
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">دورة النسخ الاحتياطي التلقائي</label>
            <select className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors">
              <option>معطل</option>
              <option>يومياً</option>
              <option>أسبوعياً</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">تنبيهات نواقص المخزون تلقائياً</label>
            <select className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors">
              <option>مفعلة</option>
              <option>معطلة</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">توليد مسيرات الرواتب</label>
            <select className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors">
              <option>توليد تلقائي (Draft)</option>
              <option>توليد واعتداد تلقائي</option>
              <option>يدوي فقط</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">يوم توليد مسيرات الرواتب</label>
            <select className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors">
              <option>25</option>
              <option>28</option>
              <option>30</option>
            </select>
          </div>
        </div>

        <div className="mt-8 bg-blue-500/5 border border-blue-500/20 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-blue-700 dark:text-blue-400 flex items-center gap-2">
            <Terminal size={16} /> أوامر وجدولة المهام التلقائية (Cron Jobs) في الاستضافات (cPanel / Hostinger)
          </h3>
          <div className="space-y-3">
            <div>
              <div className="text-xs font-semibold text-muted-foreground mb-1">1. الأمر المخصص للمسارات (أمر CLI PHP المباشر - ينصح به لـ Hostinger/cPanel):</div>
              <div className="flex gap-2">
                <code className="flex-1 bg-black/5 dark:bg-black/40 border border-border rounded-lg px-3 py-2 text-[11px] font-mono text-left rtl:text-right flex items-center overflow-x-auto whitespace-nowrap" dir="ltr">
                  /usr/bin/php -q /home/u123456/domains/alfares.net/public_html/erp/public/cron.php key=cron_x9vr24GEKcFey1idexQ
                </code>
                <Button size="sm" variant="outline" className="text-xs">نسخ</Button>
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-muted-foreground mb-1">2. أمر تشغيل الويب (cURL - Web Fetch URL):</div>
              <div className="flex gap-2">
                <code className="flex-1 bg-black/5 dark:bg-black/40 border border-border rounded-lg px-3 py-2 text-[11px] font-mono text-left rtl:text-right flex items-center overflow-x-auto whitespace-nowrap" dir="ltr">
                  curl -sL "https://erp.alfares.net/cron?key=cron_x9vr24GEKcFey1idexQ"
                </code>
                <Button size="sm" variant="outline" className="text-xs">نسخ</Button>
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-muted-foreground mb-1">3. أمر تشغيل الخادم (في حال توفر صلاحية SSH):</div>
              <div className="flex gap-2">
                <code className="flex-1 bg-black/5 dark:bg-black/40 border border-border rounded-lg px-3 py-2 text-[11px] font-mono text-left rtl:text-right flex items-center overflow-x-auto whitespace-nowrap" dir="ltr">
                  php /home/u123456/domains/alfares.net/public_html/erp/spark cron:run
                </code>
                <Button size="sm" variant="outline" className="text-xs">نسخ</Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── 8. Cron Logs ────────────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl shadow-sm p-6 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-border">
          <h2 className="text-sm font-black text-foreground flex items-center gap-2">
            <Clock size={18} className="text-red" />
            سجل وحالة تشغيل المهام المجدولة تلقائياً
          </h2>
          <div className="flex gap-2">
            <Button variant="outline" className="text-xs h-8 px-3 rounded-lg bg-bg3 hover:bg-bg3">تفريغ السجل</Button>
            <Button className="text-xs h-8 px-3 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white shadow-sm border-none gap-1.5">
              <RefreshCcw size={12} /> تشغيل المهام المجدولة يدوياً الآن
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[11px] text-left rtl:text-right">
            <thead className="bg-bg3/50 text-muted-foreground font-bold border-b border-border">
              <tr>
                <th className="px-4 py-3 whitespace-nowrap">تاريخ التشغيل</th>
                <th className="px-4 py-3 whitespace-nowrap">المهام المضمنة</th>
                <th className="px-4 py-3 whitespace-nowrap text-center">مدة التنفيذ</th>
                <th className="px-4 py-3 whitespace-nowrap text-center">الحالة</th>
                <th className="px-4 py-3 min-w-[400px]">التفاصيل والخرج</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[1, 2, 3].map((_, idx) => (
                <tr key={idx} className="hover:bg-bg3/30 transition-colors">
                  <td className="px-4 py-3 font-semibold text-foreground whitespace-nowrap" dir="ltr">11:34:48 2026-06-30</td>
                  <td className="px-4 py-3 font-mono text-muted-foreground" dir="ltr">
                    low_stock_check, sales_overdue_check, partners_balance_check
                  </td>
                  <td className="px-4 py-3 text-center font-mono">1.2354 ثانية</td>
                  <td className="px-4 py-3 text-center">
                    <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">نجاح تام</span>
                  </td>
                  <td className="px-4 py-3 font-mono text-[10px] text-muted-foreground leading-relaxed">
                    [DB Backup] [SKIP]: النسخ الاحتياطية التلقائية معطلة. | [Low Stock] [SUCCESS]: تم فحص رصيد المخازن لعدد 6 صنفاً بنجاح، وإصدار التنبيهات اللازمة. | [Payroll] [SKIP]: التوليد غير مستحق اليوم (اليوم الحالي: 30، يوم الجدولة المحدد: 25).
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── 9. Danger Zone ──────────────────────────────────────────────── */}
      <div className="bg-red/5 border border-red/20 rounded-2xl p-6 space-y-6">
        <h2 className="text-sm font-black text-red flex items-center gap-2 pb-4 border-b border-red/20">
          <ShieldAlert size={18} />
          منطقة التحكم المتقدمة لخطر النظام والبيانات التجريبية
        </h2>
        
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-red/10">
            <div>
              <div className="text-sm font-bold text-foreground">1. تصفير النظام ومسح كافة البيانات والعمليات</div>
              <div className="text-xs text-muted-foreground mt-1 max-w-2xl leading-relaxed">
                سيقوم هذا الإجراء بحذف جميع فواتير المبيعات، المشتريات، جلسات نقاط البيع، حركات المخزون، السندات المالية، المصروفات، وأرصدة العملاء والموردين. 
                <span className="font-bold text-red"> سيبقي هذا الإجراء فقط على: قائمة الأصناف والمستودعات والمستخدمين.</span> للبدء الفعلي بعد التجربة من نقطة الصفر.
              </div>
            </div>
            <Button variant="destructive" className="shrink-0 text-xs font-bold h-9">
              إفراغ وتصفير النظام بالكامل
            </Button>
          </div>

          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-sm font-bold text-foreground">2. حقن بيانات تجريبية وهمية (Demo Data)</div>
              <div className="text-xs text-muted-foreground mt-1 max-w-2xl leading-relaxed">
                سيقوم هذا الإجراء بإضافة 500 فاتورة مبيعات ومشتريات، حركة مخزون، وحركات مالية، بالإضافة لـ 50 عميل ومورد، و 100 صنف. يستخدم فقط لمعاينة قوة تقارير النظام والأداء بشكل سريع.
              </div>
            </div>
            <Button className="shrink-0 text-xs font-bold h-9 bg-emerald-600 hover:bg-emerald-700 text-white">
              حقن بيانات Demo تجريبية
            </Button>
          </div>
        </div>
      </div>

    </div>
  );
}
