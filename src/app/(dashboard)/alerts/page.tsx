"use client";

import { useState } from "react";
import { 
  Lock, Unlock, ShoppingCart, Clock, Check, 
  Filter, CheckCircle2, ChevronLeft, ChevronDown
} from "lucide-react";
import { Button } from "@/components/ui/button";

const MOCK_ALERTS = [
  {
    id: 1,
    title: "فتح وردية POS جديدة",
    description: "قام المستخدم المدير العام بفتح وردية بيع جديدة للمستودع (المستودع الرئيسي) بنقدية افتتاحية بقيمة 0.00 ج.م",
    timestamp: "2026-06-30 16:05:13",
    type: "shift_open",
    isRead: false,
  },
  {
    id: 2,
    title: "إغلاق وردية POS",
    description: "تم إغلاق الوردية رقم #41 للكاشير (المدير العام) بنقدية إغلاق بقيمة 0.00 ج.م",
    timestamp: "2026-06-30 16:05:04",
    type: "shift_close",
    isRead: true,
  },
  {
    id: 3,
    title: "فاتورة مبيعات POS جديدة",
    description: "تم تسجيل مبيعات POS جديدة بقيمة 220.00 ج.م برقم مرجعي (INV-20260630-0104)",
    timestamp: "2026-06-30 16:03:53",
    type: "sale",
    isRead: true,
  },
  {
    id: 4,
    title: "فتح وردية POS جديدة",
    description: "قام المستخدم المدير العام بفتح وردية بيع جديدة للمستودع (المستودع الرئيسي) بنقدية افتتاحية بقيمة 0.00 ج.م",
    timestamp: "2026-06-30 16:03:34",
    type: "shift_open",
    isRead: true,
  },
];

export default function AlertsPage() {
  const [alerts, setAlerts] = useState(MOCK_ALERTS);

  const markAllAsRead = () => {
    setAlerts(alerts.map(a => ({ ...a, isRead: true })));
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'shift_open':
        return <div className="w-12 h-12 rounded-full bg-card border border-primary/30 text-primary flex items-center justify-center shrink-0"><Unlock size={22} strokeWidth={1.5} /></div>;
      case 'shift_close':
        return <div className="w-12 h-12 rounded-full bg-card border border-amber-500/30 text-amber-500 flex items-center justify-center shrink-0"><Lock size={22} strokeWidth={1.5} /></div>;
      case 'sale':
        return <div className="w-12 h-12 rounded-full bg-card border border-emerald-500/30 text-emerald-500 flex items-center justify-center shrink-0"><ShoppingCart size={22} strokeWidth={1.5} /></div>;
      default:
        return <div className="w-12 h-12 rounded-full bg-card border border-gray-500/30 text-gray-500 flex items-center justify-center shrink-0"><Clock size={22} strokeWidth={1.5} /></div>;
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500" dir="rtl">
      
      {/* Header */}
      <div className="bg-card border border-border rounded-2xl p-8 shadow-sm text-right mb-6 relative overflow-hidden">
        <h1 className="text-2xl font-black text-foreground mb-2">سجل الإشعارات العام</h1>
        <p className="text-sm text-muted-foreground font-semibold">
          متابعة ورصد كافة التنبيهات والتحركات الهامة والنشاطات الصادرة من النظام.
        </p>
        
        {/* Decorative background element */}
        <div className="absolute left-0 top-0 w-32 h-32 bg-bg3/50 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl pointer-events-none"></div>
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">
        
        {/* Toolbar */}
        <div className="p-4 border-b border-border bg-bg3/30 flex items-center justify-between">
          
          {/* Filters (Right side in RTL) */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <select className="appearance-none bg-bg1 border border-border rounded-xl py-2 pr-4 pl-10 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer min-w-[150px]">
                <option value="">-- كل درجات الأهمية --</option>
                <option value="high">عالية</option>
                <option value="normal">عادية</option>
              </select>
              <ChevronDown size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            </div>

            <div className="relative">
              <select className="appearance-none bg-bg1 border border-border rounded-xl py-2 pr-4 pl-10 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer min-w-[140px]">
                <option value="">-- كل الحالات --</option>
                <option value="read">مقروء</option>
                <option value="unread">غير مقروء</option>
              </select>
              <ChevronDown size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            </div>

            <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl px-5 text-xs font-bold transition-all shadow-md shadow-primary/20 flex items-center gap-2">
              <Filter size={16} />
              تصفية النتائج
            </Button>
          </div>

          {/* Mark All As Read Button (Left side in RTL) */}
          <Button 
            onClick={markAllAsRead}
            className="bg-transparent hover:bg-bg2 text-foreground border border-border rounded-xl px-5 text-xs font-bold transition-all shadow-sm flex items-center gap-2"
          >
            تعيين الكل كمقروء
            <CheckCircle2 size={16} className="text-muted-foreground" />
          </Button>
          
        </div>

        {/* Notifications List */}
        <div className="flex flex-col divide-y divide-border">
          {alerts.map((alert) => (
            <div 
              key={alert.id} 
              className={`flex items-center justify-between p-6 transition-colors hover:bg-bg3/30 ${!alert.isRead ? 'bg-primary/5' : ''}`}
            >
              
              {/* Right Content & Icon */}
              <div className="flex items-start gap-4">
                {getAlertIcon(alert.type)}
                
                <div className="space-y-1 pt-1">
                  <div className="flex items-center gap-3">
                    <h3 className={`text-base font-bold ${!alert.isRead ? 'text-foreground' : 'text-foreground/80'}`}>
                      {alert.title}
                    </h3>
                    {!alert.isRead && <span className="text-primary text-[11px] font-bold">جديد</span>}
                  </div>
                  <p className="text-sm text-muted-foreground font-medium">
                    {alert.description}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground/70 font-medium pt-1">
                    <Clock size={14} />
                    <span dir="ltr">{alert.timestamp}</span>
                  </div>
                </div>
              </div>

              {/* Left Action & Status */}
              <div className="flex items-center gap-6 shrink-0">
                {alert.isRead ? (
                  <Check size={18} className="text-muted-foreground opacity-50" />
                ) : (
                  <div className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_8px_rgba(194,16,42,0.6)]"></div>
                )}
                
                <button className="flex items-center gap-2 px-5 py-2.5 bg-transparent border border-border rounded-xl text-xs font-bold text-muted-foreground hover:text-foreground hover:border-muted-foreground/30 transition-all">
                  عرض التفاصيل <ChevronLeft size={14} />
                </button>
              </div>
              
            </div>
          ))}
        </div>

      </div>

      {/* Footer Text */}
      <div className="mt-8 text-center text-[11px] text-muted-foreground font-medium pb-4">
        © 2026 نظام Axon ERP - جميع الحقوق محفوظة
      </div>

    </div>
  );
}
