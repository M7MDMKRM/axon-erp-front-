"use client";

import { useState } from "react";
import {
  Wallet, ShoppingCart, CircleDollarSign, MonitorSmartphone,
  ChevronDown, ArrowLeftRight, ChevronRight, Info
} from "lucide-react";

export default function CashierDashboardPage() {
  return (
    <div className="space-y-6 max-w-[1500px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500" dir="rtl">
      
      {/* ── Top Nav Bar Area ── */}
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex items-center gap-3 bg-card border border-border p-1.5 rounded-lg shadow-sm text-sm">
          <div className="flex items-center gap-2 px-3 border-l border-border text-muted-foreground hover:text-foreground cursor-pointer">
            <span className="font-semibold text-primary">الفترة:</span> تصفية سريعة <ChevronDown size={14} />
          </div>
          <div className="flex items-center gap-2 px-3 border-l border-border text-muted-foreground hover:text-foreground cursor-pointer opacity-50 pointer-events-none">
            من تاريخ <ArrowLeftRight size={12} className="mx-1" /> إلى تاريخ
          </div>
        </div>
        <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg text-sm font-bold shadow-md shadow-primary/20 flex items-center gap-2">
           <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
           كافة الفروع والمستودعات
        </button>
      </div>

      {/* ── Header Titles ── */}
      <div className="text-right">
        <h1 className="text-2xl font-black text-foreground">
          لوحة القيادة والمؤشرات التحليلية
        </h1>
        <p className="text-sm text-muted-foreground mt-1 font-medium max-w-3xl">
          مرحباً بك في نظام الفارس التجاري الشامل، نظرة عامة متكاملة على أداء النشاط، والتحركات المالية، والمخزون، والصيانة، والشركاء، والموارد البشرية.
        </p>
      </div>

      {/* ── Welcome Banner ── */}
      <div className="bg-gradient-to-r from-primary to-red-900 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg relative overflow-hidden">
        {/* Decorational background elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>
        
        <div className="text-right z-10">
          <h2 className="text-xl md:text-2xl font-black text-white mb-2">
            أهلاً بك، أمين الخزينة / الكاشير: أحمد خليل - كاشير
          </h2>
          <p className="text-sm font-medium text-white/80">
            أنت تمتلك الصلاحية للوصول لنقاط البيع السريعة، إتمام الفواتير النقدية، وإدارة ورديتك الحالية.
          </p>
        </div>
        
        <div className="z-10 shrink-0">
          <div className="bg-white/10 hover:bg-white/20 transition-colors cursor-pointer border border-white/20 backdrop-blur-sm rounded-full px-6 py-2.5 flex items-center gap-2 text-white font-bold text-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
            لا يوجد وردية مفتوحة حالياً
          </div>
        </div>
      </div>

      {/* ── KPIs ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-card border border-primary/20 rounded-2xl p-6 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 h-full w-1 bg-primary transition-all duration-300 group-hover:w-2"></div>
          <div className="text-right flex-1">
            <p className="text-xs font-bold text-muted-foreground mb-1">عدد عمليات البيع اليوم</p>
            <div className="flex items-end justify-start gap-1">
              <p className="text-2xl font-black text-foreground" dir="rtl">0 عملية</p>
            </div>
          </div>
          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20 shrink-0 mr-4">
            <ShoppingCart size={24} />
          </div>
        </div>

        <div className="bg-card border border-emerald-500/20 rounded-2xl p-6 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 h-full w-1 bg-emerald-500 transition-all duration-300 group-hover:w-2"></div>
          <div className="text-right flex-1">
            <p className="text-xs font-bold text-muted-foreground mb-1">إجمالي مبيعاتك اليوم</p>
            <div className="flex items-end justify-start gap-1">
              <p className="text-2xl font-black text-emerald-500" dir="ltr">0.00 ج.م</p>
            </div>
          </div>
          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shrink-0 mr-4">
            <CircleDollarSign size={24} />
          </div>
        </div>

        <div className="bg-card border border-indigo-500/20 rounded-2xl p-6 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 h-full w-1 bg-indigo-500 transition-all duration-300 group-hover:w-2"></div>
          <div className="text-right flex-1">
            <p className="text-xs font-bold text-muted-foreground mb-1">النقدية المتوفرة بالصندوق</p>
            <div className="flex items-end justify-start gap-1">
              <p className="text-2xl font-black text-foreground" dir="ltr">0.00 ج.م</p>
            </div>
          </div>
          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 shrink-0 mr-4">
            <Wallet size={24} />
          </div>
        </div>
      </div>

      {/* ── Enter POS Button ── */}
      <div className="flex justify-end mt-4">
        <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-xl text-sm font-black shadow-md shadow-primary/20 flex items-center gap-2 transition-transform hover:scale-105 active:scale-95">
          <MonitorSmartphone size={18} /> الدخول لنقطة الـ POS
        </button>
      </div>

      {/* ── Latest Sales Table ── */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden mt-6 min-h-[300px] flex flex-col">
        <div className="p-5 border-b border-border flex justify-end items-center bg-bg2/50">
          <h2 className="text-sm font-black text-foreground flex items-center gap-2 mr-4">
            آخر مبيعاتك الصادرة اليوم
          </h2>
        </div>
        
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-sm text-center h-full">
            <thead className="text-muted-foreground font-bold border-b border-border/50 text-xs bg-bg2">
              <tr>
                <th className="px-6 py-4">الإجمالي</th>
                <th className="px-6 py-4">تاريخ البيع</th>
                <th className="px-6 py-4">العميل</th>
                <th className="px-6 py-4">المرجع</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30 relative">
              {/* Empty state */}
              <tr>
                <td colSpan={4} className="h-48 text-center text-muted-foreground">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Info size={32} className="opacity-20" />
                    <p className="font-bold text-xs opacity-50">لا يوجد مبيعات صادرة اليوم حتى الآن</p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
