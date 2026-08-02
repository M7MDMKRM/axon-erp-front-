"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight, Save, Plus, Trash2, Receipt, Truck, Calendar, FileText
} from "lucide-react";
import { useRouter } from "next/navigation";

// Mock Data
const MOCK_SUPPLIERS = [
  { id: "1", name: "الشركة النيلية المتكاملة" },
  { id: "2", name: "مؤسسة الرياض لتوريد الآلات" },
  { id: "3", name: "شركة الدلتا للمواد الغذائية" },
  { id: "4", name: "مصنع الأهرام للأثاث" },
];

const MOCK_ITEMS = [
  { id: "101", name: "كاميرا مراقبة خارجية 4K", price: 250 },
  { id: "102", name: "جهاز تسجيل NVR 8 قنوات", price: 600 },
  { id: "103", name: "كابل شبكة CAT6 لفة 305 متر", price: 180 },
  { id: "104", name: "وحدة تغذية Power Supply 12V", price: 30 },
];

export default function NewPurchaseInvoicePage() {
  const router = useRouter();
  
  const [basicInfo, setBasicInfo] = useState({
    supplierId: "",
    date: new Date().toISOString().split('T')[0],
    referenceNo: "",
    paymentMethod: "آجل",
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
        
        // Auto-fill cost price when item selected
        if (field === "itemId") {
          const selectedMockItem = MOCK_ITEMS.find(m => m.id === value);
          if (selectedMockItem) {
            updatedItem.price = selectedMockItem.price; // This represents cost price now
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
  const tax = subTotal * 0.15; // 15% VAT
  const grandTotal = subTotal + tax;

  const handleSave = () => {
    alert("تم حفظ فاتورة المشتريات بنجاح (محاكاة)");
    router.push("/purchases/invoices");
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500" dir="rtl">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/purchases/invoices" className="w-10 h-10 bg-bg3/50 hover:bg-bg3 border border-border rounded-xl flex items-center justify-center transition-colors">
            <ChevronRight size={18} className="text-muted-foreground" />
          </Link>
          <div>
            <h1 className="text-2xl font-black text-foreground">فاتورة شراء جديدة</h1>
            <p className="text-sm text-muted-foreground font-semibold mt-1">
              إدخال تفاصيل المشتريات وإضافتها إلى المخزون وتأكيد المبالغ المستحقة للموردين.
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
        
        {/* Main Form Content */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Basic Info Card */}
          <div className="bg-card border border-border rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-black text-foreground mb-6 flex items-center gap-2">
              <Receipt size={18} className="text-primary" />
              البيانات الأساسية للفاتورة
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                  <Truck size={14} /> المورد
                </label>
                <select 
                  className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={basicInfo.supplierId}
                  onChange={(e) => setBasicInfo({...basicInfo, supplierId: e.target.value})}
                >
                  <option value="">-- اختر المورد --</option>
                  {MOCK_SUPPLIERS.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                  <FileText size={14} /> الرقم المرجعي (رقم فاتورة المورد)
                </label>
                <input 
                  type="text" 
                  className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="مثال: INV-987654"
                  value={basicInfo.referenceNo}
                  onChange={(e) => setBasicInfo({...basicInfo, referenceNo: e.target.value})}
                />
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
                  <FileText size={14} /> طريقة الدفع
                </label>
                <select 
                  className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={basicInfo.paymentMethod}
                  onChange={(e) => setBasicInfo({...basicInfo, paymentMethod: e.target.value})}
                >
                  <option value="آجل">آجل (عن طريق الحساب)</option>
                  <option value="نقدي">نقدي (تم الدفع)</option>
                  <option value="تحويل بنكي">تحويل بنكي</option>
                </select>
              </div>
            </div>
          </div>

          {/* Items Table Card */}
          <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="text-lg font-black text-foreground flex items-center gap-2">
                <FileText size={18} className="text-primary" />
                الأصناف المستلمة (Purchased Items)
              </h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-right">
                <thead className="bg-bg3/50 border-b border-border">
                  <tr>
                    <th className="px-4 py-3 text-xs font-black text-muted-foreground w-1/3">الصنف / المادة</th>
                    <th className="px-4 py-3 text-xs font-black text-muted-foreground w-32">الكمية المستلمة</th>
                    <th className="px-4 py-3 text-xs font-black text-muted-foreground w-32">تكلفة الوحدة</th>
                    <th className="px-4 py-3 text-xs font-black text-muted-foreground w-32">الإجمالي</th>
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
                إضافة سطر جديد
              </button>
            </div>
          </div>
          
          {/* Notes */}
          <div className="bg-card border border-border rounded-2xl shadow-sm p-6">
            <h2 className="text-sm font-black text-foreground mb-4">ملاحظات الفاتورة</h2>
            <textarea 
              rows={3}
              placeholder="اكتب أي ملاحظات داخلية تتعلق بهذه المشتريات..."
              className="w-full bg-bg3/50 border border-border rounded-xl p-4 text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
              value={basicInfo.notes}
              onChange={(e) => setBasicInfo({...basicInfo, notes: e.target.value})}
            />
          </div>

        </div>

        {/* Sidebar Summary */}
        <div className="xl:col-span-1 space-y-6">
          <div className="bg-card border border-border rounded-2xl shadow-sm p-6 sticky top-6">
            <h2 className="text-lg font-black text-foreground mb-6 border-b border-border pb-4">ملخص تكلفة المشتريات</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-muted-foreground">التكلفة الفرعية</span>
                <span className="text-sm font-black text-foreground">{subTotal.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-muted-foreground">الخصم المكتسب</span>
                <span className="text-sm font-black text-red-500">0.00 ج.م</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-muted-foreground">الضريبة المضافة (15%)</span>
                <span className="text-sm font-black text-foreground">{tax.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م</span>
              </div>

              <div className="pt-4 border-t border-border mt-4">
                <div className="flex justify-between items-center bg-primary/5 rounded-xl p-4 border border-primary/10">
                  <span className="text-base font-black text-primary">إجمالي الفاتورة</span>
                  <span className="text-xl font-black text-primary">{grandTotal.toLocaleString("ar-EG", { minimumFractionDigits: 2 })} ج.م</span>
                </div>
              </div>
            </div>

            <button 
              onClick={handleSave}
              className="w-full mt-6 flex items-center justify-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary/90 text-white text-sm font-black rounded-xl transition-colors shadow-md shadow-primary/20"
            >
              <Save size={18} />
              تسجيل فاتورة المشتريات
            </button>
            <p className="text-[11px] text-center text-muted-foreground mt-3 font-semibold">
              بمجرد التسجيل سيتم زيادة الكميات في المخزون وإضافة المبلغ لحساب المورد إذا كانت آجلة.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
