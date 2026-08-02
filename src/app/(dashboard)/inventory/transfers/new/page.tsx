"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight, Save, Plus, Trash2, ArrowRightLeft, Package, Calendar
} from "lucide-react";
import { useRouter } from "next/navigation";

// Mock Data
const MOCK_WAREHOUSES = [
  "المستودع الرئيسي",
  "مستودع الفرع الأول",
  "مستودع الفرع الثاني",
  "مستودع الإنتاج"
];

const MOCK_ITEMS = [
  { id: "101", name: "كاميرا مراقبة خارجية 4K", stock: 120 },
  { id: "102", name: "جهاز تسجيل NVR 8 قنوات", stock: 45 },
  { id: "103", name: "كابل شبكة CAT6 لفة 305 متر", stock: 200 },
  { id: "104", name: "وحدة تغذية Power Supply 12V", stock: 15 },
];

export default function NewTransferPage() {
  const router = useRouter();
  
  const [transferInfo, setTransferInfo] = useState({
    date: new Date().toISOString().split('T')[0],
    fromWarehouse: "المستودع الرئيسي",
    toWarehouse: "مستودع الفرع الأول",
    notes: ""
  });

  const [items, setItems] = useState([
    { id: Date.now().toString(), itemId: "", quantity: 1, availableStock: 0 }
  ]);

  const handleAddItem = () => {
    setItems([...items, { id: Date.now().toString(), itemId: "", quantity: 1, availableStock: 0 }]);
  };

  const handleRemoveItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const handleItemChange = (id: string, field: string, value: any) => {
    setItems(items.map(item => {
      if (item.id === id) {
        let updatedItem = { ...item, [field]: value };
        
        if (field === "itemId") {
          const selectedMockItem = MOCK_ITEMS.find(m => m.id === value);
          if (selectedMockItem) {
            updatedItem.availableStock = selectedMockItem.stock;
          } else {
            updatedItem.availableStock = 0;
          }
        }
        
        return updatedItem;
      }
      return item;
    }));
  };

  const totalQty = items.reduce((sum, item) => sum + (parseFloat(item.quantity.toString()) || 0), 0);

  const handleSave = () => {
    if (transferInfo.fromWarehouse === transferInfo.toWarehouse) {
      alert("خطأ: لا يمكن التحويل لنفس المستودع!");
      return;
    }
    alert("تم تسجيل عملية التحويل بنجاح (محاكاة)");
    router.push("/inventory/transfers");
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-[1200px] mx-auto" dir="rtl">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/inventory/transfers" className="w-10 h-10 bg-bg3/50 hover:bg-bg3 border border-border rounded-xl flex items-center justify-center transition-colors">
            <ChevronRight size={18} className="text-muted-foreground" />
          </Link>
          <div>
            <h1 className="text-2xl font-black text-foreground">تحويل مخزني جديد</h1>
            <p className="text-sm text-muted-foreground font-semibold mt-1">
              نقل البضائع والأصناف بين مستودعاتك المختلفة
            </p>
          </div>
        </div>

        <button 
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary/90 text-white text-sm font-black rounded-xl transition-colors shadow-md shadow-primary/20"
        >
          <Save size={16} />
          تنفيذ التحويل
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Main Form Content */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Basic Info Card */}
          <div className="bg-card border border-border rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-black text-foreground mb-6 flex items-center gap-2">
              <ArrowRightLeft size={18} className="text-primary" />
              تفاصيل عملية التحويل
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                  تاريخ التحويل
                </label>
                <input 
                  type="date" 
                  className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={transferInfo.date}
                  onChange={(e) => setTransferInfo({...transferInfo, date: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                  ملاحظات
                </label>
                <input 
                  type="text" 
                  placeholder="سبب التحويل أو رقم الإذن الداخلي"
                  className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={transferInfo.notes}
                  onChange={(e) => setTransferInfo({...transferInfo, notes: e.target.value})}
                />
              </div>

              <div className="space-y-2 p-4 bg-red-500/5 rounded-xl border border-red-500/20">
                <label className="text-xs font-black text-red-500 flex items-center gap-1.5 mb-2">
                  <ArrowRightLeft size={14} /> من مستودع (المصدر)
                </label>
                <select 
                  className="w-full bg-white dark:bg-zinc-800 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-red-500/50"
                  value={transferInfo.fromWarehouse}
                  onChange={(e) => setTransferInfo({...transferInfo, fromWarehouse: e.target.value})}
                >
                  {MOCK_WAREHOUSES.map(w => (
                    <option key={w} value={w}>{w}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2 p-4 bg-emerald-500/5 rounded-xl border border-emerald-500/20">
                <label className="text-xs font-black text-emerald-500 flex items-center gap-1.5 mb-2">
                  <ArrowRightLeft size={14} /> إلى مستودع (الوجهة)
                </label>
                <select 
                  className="w-full bg-white dark:bg-zinc-800 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  value={transferInfo.toWarehouse}
                  onChange={(e) => setTransferInfo({...transferInfo, toWarehouse: e.target.value})}
                >
                  {MOCK_WAREHOUSES.map(w => (
                    <option key={w} value={w}>{w}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Items Table Card */}
          <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="text-lg font-black text-foreground flex items-center gap-2">
                <Package size={18} className="text-primary" />
                الأصناف المراد تحويلها
              </h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-right">
                <thead className="bg-bg3/50 border-b border-border">
                  <tr>
                    <th className="px-4 py-3 text-xs font-black text-muted-foreground w-1/2">الصنف</th>
                    <th className="px-4 py-3 text-xs font-black text-muted-foreground w-32">المتوفر بالمصدر</th>
                    <th className="px-4 py-3 text-xs font-black text-muted-foreground w-32">الكمية للتحويل</th>
                    <th className="px-4 py-3 w-16"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {items.map((item) => (
                    <tr key={item.id} className="hover:bg-bg3/20 transition-colors">
                      <td className="px-4 py-3">
                        <select 
                          className="w-full bg-transparent border border-border rounded-lg px-3 py-2 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                          value={item.itemId}
                          onChange={(e) => handleItemChange(item.id, "itemId", e.target.value)}
                        >
                          <option value="">-- اختر صنفاً --</option>
                          {MOCK_ITEMS.map(i => (
                            <option key={i.id} value={i.id}>{i.name}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <div className="w-full bg-bg3/50 border border-border rounded-lg px-3 py-2 text-sm font-bold text-foreground text-center opacity-70">
                          {item.availableStock}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <input 
                          type="number" 
                          min="1"
                          max={item.availableStock}
                          className={`w-full bg-transparent border rounded-lg px-3 py-2 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-center ${
                            item.quantity > item.availableStock ? "border-red-500 text-red-500 bg-red-500/10" : "border-border"
                          }`}
                          value={item.quantity}
                          onChange={(e) => handleItemChange(item.id, "quantity", parseFloat(e.target.value) || 0)}
                        />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button 
                          onClick={() => handleRemoveItem(item.id)}
                          className="w-8 h-8 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors mx-auto disabled:opacity-50"
                          disabled={items.length === 1}
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t border-border bg-bg3/30">
              <button 
                onClick={handleAddItem}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-800 border border-border hover:border-primary/50 hover:text-primary text-foreground text-xs font-black rounded-xl transition-all shadow-sm"
              >
                <Plus size={14} />
                إضافة صنف آخر
              </button>
            </div>
          </div>

        </div>

        {/* Sidebar Summary */}
        <div className="xl:col-span-1 space-y-6">
          <div className="bg-card border border-border rounded-2xl shadow-sm p-6 sticky top-6">
            <h2 className="text-lg font-black text-foreground mb-6 border-b border-border pb-4">ملخص التحويل</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-muted-foreground">عدد الأصناف المختلفة</span>
                <span className="text-sm font-black text-foreground">{items.length}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-muted-foreground">إجمالي الكميات (الوحدات)</span>
                <span className="text-sm font-black text-foreground">{totalQty}</span>
              </div>

              <div className="pt-4 border-t border-border mt-4">
                <div className="flex justify-between items-center bg-primary/5 rounded-xl p-4 border border-primary/10">
                  <span className="text-sm font-black text-primary">المستودع الوجهة سيتلقى</span>
                  <span className="text-lg font-black text-primary">{totalQty} وحدة</span>
                </div>
              </div>
            </div>

            <button 
              onClick={handleSave}
              className="w-full mt-6 flex items-center justify-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary/90 text-white text-sm font-black rounded-xl transition-colors shadow-md shadow-primary/20"
            >
              <ArrowRightLeft size={18} />
              تنفيذ التحويل
            </button>
            <p className="text-[11px] text-center text-muted-foreground mt-3 font-semibold">
              سيتم خصم الكمية من المستودع المصدر وإضافتها للوجهة مباشرة عند التنفيذ.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
