"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight, Save, Plus, Trash2, Receipt, User, Calendar, FileText
} from "lucide-react";
import { useRouter } from "next/navigation";

// Mock Data
const MOCK_CUSTOMERS = [
  { id: "1", name: "شركة الأفق للتجارة" },
  { id: "2", name: "مؤسسة الرواد" },
  { id: "3", name: "عميل نقدي عام" },
  { id: "4", name: "شركة المكانكوبيترلف المصنوعة" },
];

const MOCK_ITEMS = [
  { id: "101", name: "كاميرا مراقبة خارجية 4K", price: 350 },
  { id: "102", name: "جهاز تسجيل NVR 8 قنوات", price: 800 },
  { id: "103", name: "كابل شبكة CAT6 لفة 305 متر", price: 250 },
  { id: "104", name: "وحدة تغذية Power Supply 12V", price: 45 },
];

export default function NewInvoicePage() {
  const router = useRouter();
  
  const [basicInfo, setBasicInfo] = useState({
    customerId: "",
    date: new Date().toISOString().split('T')[0],
    dueDate: "",
    paymentMethod: "نقدي",
    notes: ""
  });

  const [items, setItems] = useState([
    { id: Date.now().toString(), itemId: "", quantity: 1, price: 0, total: 0 }
  ]);

  const handleAddItem = () => {
    setItems([...items, { id: Date.now().toString(), itemId: "", quantity: 1, price: 0, total: 0 }]);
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
        
        // Auto-fill price when item selected
        if (field === "itemId") {
          const selectedMockItem = MOCK_ITEMS.find(m => m.id === value);
          if (selectedMockItem) {
            updatedItem.price = selectedMockItem.price;
          } else {
            updatedItem.price = 0;
          }
        }
        
        // Auto-calculate total
        updatedItem.total = updatedItem.quantity * updatedItem.price;
        return updatedItem;
      }
      return item;
    }));
  };

  // Calculations
  const subTotal = items.reduce((sum, item) => sum + item.total, 0);
  const tax = subTotal * 0.15; // 15% VAT for example
  const grandTotal = subTotal + tax;

  const handleSave = () => {
    // In a real app, send data to backend here
    alert("تم حفظ الفاتورة بنجاح (محاكاة)");
    router.push("/sales/invoices");
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500" dir="rtl">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/sales/invoices" className="w-10 h-10 bg-bg3/50 hover:bg-bg3 border border-border rounded-xl flex items-center justify-center transition-colors">
            <ChevronRight size={18} className="text-muted-foreground" />
          </Link>
          <div>
            <h1 className="text-2xl font-black text-foreground">إنشاء فاتورة مبيعات جديدة</h1>
            <p className="text-sm text-muted-foreground font-semibold mt-1">
              إدخال تفاصيل الفاتورة، اختيار الأصناف، وإصدار الفاتورة للعميل.
            </p>
          </div>
        </div>

        <button 
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary/90 text-white text-sm font-black rounded-xl transition-colors shadow-md shadow-primary/20"
        >
          <Save size={16} />
          حفظ الفاتورة
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Main Form Content - Left side (takes 2 columns on large screens) */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Basic Info Card */}
          <div className="bg-card border border-border rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-black text-foreground mb-6 flex items-center gap-2">
              <Receipt size={18} className="text-primary" />
              البيانات الأساسية
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                  <User size={14} /> العميل
                </label>
                <select 
                  className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={basicInfo.customerId}
                  onChange={(e) => setBasicInfo({...basicInfo, customerId: e.target.value})}
                >
                  <option value="">-- اختر العميل --</option>
                  {MOCK_CUSTOMERS.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                  <FileText size={14} /> طريقة الدفع
                </label>
                <select 
                  className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={basicInfo.paymentMethod}
                  onChange={(e) => setBasicInfo({...basicInfo, paymentMethod: e.target.value})}
                >
                  <option value="نقدي">نقدي</option>
                  <option value="آجل">آجل</option>
                  <option value="تحويل بنكي">تحويل بنكي</option>
                  <option value="شبكة">شبكة</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                  <Calendar size={14} /> تاريخ الفاتورة
                </label>
                <input 
                  type="date" 
                  className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={basicInfo.date}
                  onChange={(e) => setBasicInfo({...basicInfo, date: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                  <Calendar size={14} /> تاريخ الاستحقاق
                </label>
                <input 
                  type="date" 
                  className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={basicInfo.dueDate}
                  onChange={(e) => setBasicInfo({...basicInfo, dueDate: e.target.value})}
                />
              </div>
            </div>
          </div>

          {/* Items Table Card */}
          <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="text-lg font-black text-foreground flex items-center gap-2">
                <FileText size={18} className="text-primary" />
                الأصناف والخدمات
              </h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-right">
                <thead className="bg-bg3/50 border-b border-border">
                  <tr>
                    <th className="px-4 py-3 text-xs font-black text-muted-foreground w-1/3">الصنف / الوصف</th>
                    <th className="px-4 py-3 text-xs font-black text-muted-foreground w-32">الكمية</th>
                    <th className="px-4 py-3 text-xs font-black text-muted-foreground w-32">سعر الوحدة</th>
                    <th className="px-4 py-3 text-xs font-black text-muted-foreground w-32">الإجمالي</th>
                    <th className="px-4 py-3 w-16"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {items.map((item, index) => (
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
                        <input 
                          type="number" 
                          min="1"
                          className="w-full bg-transparent border border-border rounded-lg px-3 py-2 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-center"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(item.id, "quantity", parseFloat(e.target.value) || 0)}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <input 
                          type="number" 
                          min="0"
                          className="w-full bg-transparent border border-border rounded-lg px-3 py-2 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-center"
                          value={item.price}
                          onChange={(e) => handleItemChange(item.id, "price", parseFloat(e.target.value) || 0)}
                        />
                      </td>
                      <td className="px-4 py-3 font-black text-primary text-center">
                        {item.total.toLocaleString("ar-EG", { minimumFractionDigits: 2 })}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button 
                          onClick={() => handleRemoveItem(item.id)}
                          className="w-8 h-8 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors mx-auto disabled:opacity-50 disabled:hover:bg-red-500/10 disabled:hover:text-red-500"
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
                إضافة سطر جديد
              </button>
            </div>
          </div>
          
          {/* Notes */}
          <div className="bg-card border border-border rounded-2xl shadow-sm p-6">
            <h2 className="text-sm font-black text-foreground mb-4">ملاحظات الفاتورة والشروط</h2>
            <textarea 
              rows={3}
              placeholder="اكتب أي ملاحظات أو شروط تظهر في الفاتورة للعميل..."
              className="w-full bg-bg3/50 border border-border rounded-xl p-4 text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
              value={basicInfo.notes}
              onChange={(e) => setBasicInfo({...basicInfo, notes: e.target.value})}
            />
          </div>

        </div>

        {/* Sidebar - Right side (Summary) */}
        <div className="xl:col-span-1 space-y-6">
          <div className="bg-card border border-border rounded-2xl shadow-sm p-6 sticky top-6">
            <h2 className="text-lg font-black text-foreground mb-6 border-b border-border pb-4">ملخص الفاتورة</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-muted-foreground">الإجمالي الفرعي</span>
                <span className="text-sm font-black text-foreground">{subTotal.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-muted-foreground">الخصم</span>
                <span className="text-sm font-black text-red-500">0.00 ج.م</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-muted-foreground">ضريبة القيمة المضافة (15%)</span>
                <span className="text-sm font-black text-foreground">{tax.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م</span>
              </div>

              <div className="pt-4 border-t border-border mt-4">
                <div className="flex justify-between items-center bg-primary/5 rounded-xl p-4 border border-primary/10">
                  <span className="text-base font-black text-primary">الإجمالي المستحق</span>
                  <span className="text-xl font-black text-primary">{grandTotal.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م</span>
                </div>
              </div>
            </div>

            <button 
              onClick={handleSave}
              className="w-full mt-6 flex items-center justify-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary/90 text-white text-sm font-black rounded-xl transition-colors shadow-md shadow-primary/20"
            >
              <Save size={18} />
              حفظ واعتماد الفاتورة
            </button>
            <p className="text-[11px] text-center text-muted-foreground mt-3 font-semibold">
              بمجرد الاعتماد سيتم التأثير على المخزون وحساب العميل
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
