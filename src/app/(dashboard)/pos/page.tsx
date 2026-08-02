"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MonitorSmartphone, Key, Store, Banknote, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PosOpenShiftPage() {
  const router = useRouter();
  const [balance, setBalance] = useState("0.00");
  const [warehouse, setWarehouse] = useState("");
  const [notes, setNotes] = useState("");

  const handleStartShift = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate starting shift then navigate to the POS terminal
    router.push("/pos/terminal");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] animate-in fade-in slide-in-from-bottom-4 duration-500" dir="rtl">
      
      {/* Page Title */}
      <div className="w-full max-w-lg mb-6">
        <h1 className="text-2xl font-black text-foreground">وردية نقطة البيع (POS)</h1>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-lg bg-card border border-border rounded-2xl shadow-xl overflow-hidden">
        
        {/* Header Section (Primary Color) */}
        <div className="bg-primary pt-10 pb-8 px-6 flex flex-col items-center text-center relative overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4"></div>

          <div className="relative z-10 w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white mb-4 shadow-lg backdrop-blur-sm">
            <MonitorSmartphone size={32} strokeWidth={1.5} />
          </div>
          
          <h2 className="relative z-10 text-xl font-black text-white mb-2">بدء وردية جديدة بنقطة البيع</h2>
          <p className="relative z-10 text-xs font-semibold text-white/80 max-w-xs leading-relaxed">
            الرجاء إدخال التفاصيل لعهدة الصندوق لفتح درج النقود وبدء المبيعات اليومية بشكل آمن
          </p>
        </div>

        {/* Form Section */}
        <form onSubmit={handleStartShift} className="p-6 space-y-5 bg-card">
          
          {/* Warehouse */}
          <div className="space-y-2">
            <label className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
              <Store size={14} />
              مستودع الصرف (المبيعات) <span className="text-red">*</span>
            </label>
            <select
              required
              value={warehouse}
              onChange={(e) => setWarehouse(e.target.value)}
              className="w-full bg-bg1 border border-border rounded-xl px-4 py-3 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none cursor-pointer"
            >
              <option value="" disabled>-- اختر مستودع صرف المبيعات --</option>
              <option value="main">المستودع الرئيسي</option>
              <option value="branch1">فرع القاهرة</option>
            </select>
          </div>

          {/* Initial Cash */}
          <div className="space-y-2">
            <label className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
              <Banknote size={14} />
              رصيد عهدة النقدية الافتتاحي (Cash) <span className="text-red">*</span>
            </label>
            <div className="relative">
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-primary">
                <Banknote size={18} />
              </div>
              <input
                type="number"
                step="0.01"
                required
                value={balance}
                onChange={(e) => setBalance(e.target.value)}
                dir="ltr"
                className="w-full bg-bg1 border border-border rounded-xl pr-12 pl-4 py-3 text-sm font-black text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-right"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <label className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
              <PenLine size={14} />
              ملاحظات إضافية
            </label>
            <div className="relative">
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="رقم كاونتر المبيعات، عهدة الصباح، اسم المستلم، إلخ..."
                rows={3}
                className="w-full bg-bg1 border border-border rounded-xl px-4 py-3 text-sm font-semibold text-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none placeholder:text-muted-foreground/50"
              ></textarea>
              <PenLine size={14} className="absolute left-3 bottom-3 text-muted-foreground/40" />
            </div>
          </div>

          {/* Submit */}
          <div className="pt-2">
            <Button
              type="submit"
              className="w-full py-6 bg-primary hover:bg-primary/90 text-white rounded-xl text-sm font-black transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
            >
              <Key size={18} />
              فتح الوردية وتشغيل شاشة POS
            </Button>
          </div>

        </form>

      </div>
    </div>
  );
}
