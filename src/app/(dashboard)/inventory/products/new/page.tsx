"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight, Save, Package, QrCode, DollarSign, Image as ImageIcon, Box
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function NewProductPage() {
  const router = useRouter();
  
  const [basicInfo, setBasicInfo] = useState({
    name: "",
    sku: "",
    barcode: "",
    category: "",
    brand: "",
    unit: "حبة",
  });

  const [pricing, setPricing] = useState({
    purchasePrice: 0,
    salePrice: 0,
    taxRate: 15,
  });

  const [stock, setStock] = useState({
    initialQty: 0,
    warehouse: "المستودع الرئيسي",
    minStockLevel: 5,
  });

  const handleSave = () => {
    alert("تم إضافة الصنف بنجاح (محاكاة)");
    router.push("/inventory/products");
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto" dir="rtl">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/inventory/products" className="w-10 h-10 bg-bg3/50 hover:bg-bg3 border border-border rounded-xl flex items-center justify-center transition-colors">
            <ChevronRight size={18} className="text-muted-foreground" />
          </Link>
          <div>
            <h1 className="text-2xl font-black text-foreground">إضافة صنف جديد</h1>
            <p className="text-sm text-muted-foreground font-semibold mt-1">
              أدخل تفاصيل المنتج، التسعير، والرصيد الافتتاحي لإضافته إلى المخزون.
            </p>
          </div>
        </div>

        <button 
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary/90 text-white text-sm font-black rounded-xl transition-colors shadow-md shadow-primary/20"
        >
          <Save size={16} />
          حفظ الصنف
        </button>
      </div>

      <div className="space-y-6">
        
        {/* Basic Info */}
        <div className="bg-card border border-border rounded-2xl shadow-sm p-6">
          <h2 className="text-lg font-black text-foreground mb-6 flex items-center gap-2">
            <Package size={18} className="text-primary" />
            المعلومات الأساسية
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2 md:col-span-2">
              <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                اسم الصنف <span className="text-red-500">*</span>
              </label>
              <input 
                type="text" 
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="مثال: كاميرا مراقبة خارجية 4K"
                value={basicInfo.name}
                onChange={(e) => setBasicInfo({...basicInfo, name: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                رمز المنتج (SKU)
              </label>
              <input 
                type="text" 
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="مثال: CAM-4K-EXT"
                dir="ltr"
                value={basicInfo.sku}
                onChange={(e) => setBasicInfo({...basicInfo, sku: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                <QrCode size={14} /> الباركود
              </label>
              <input 
                type="text" 
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="اسحب بالباركود سكنر أو اكتب يدوياً"
                dir="ltr"
                value={basicInfo.barcode}
                onChange={(e) => setBasicInfo({...basicInfo, barcode: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                القسم / الفئة
              </label>
              <select 
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                value={basicInfo.category}
                onChange={(e) => setBasicInfo({...basicInfo, category: e.target.value})}
              >
                <option value="">-- اختر القسم --</option>
                <option value="كاميرات">كاميرات مراقبة</option>
                <option value="شبكات">شبكات وسنترالات</option>
                <option value="كابلات">كابلات وإكسسوارات</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                العلامة التجارية (Brand)
              </label>
              <input 
                type="text" 
                className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="مثال: Dahua, Hikvision..."
                value={basicInfo.brand}
                onChange={(e) => setBasicInfo({...basicInfo, brand: e.target.value})}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pricing Info */}
          <div className="bg-card border border-border rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-black text-foreground mb-6 flex items-center gap-2">
              <DollarSign size={18} className="text-primary" />
              التسعير والضريبة
            </h2>
            
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                  سعر الشراء (التكلفة)
                </label>
                <div className="relative">
                  <input 
                    type="number" 
                    min="0"
                    className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 pl-12 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    value={pricing.purchasePrice}
                    onChange={(e) => setPricing({...pricing, purchasePrice: parseFloat(e.target.value) || 0})}
                  />
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">ج.م</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                  سعر البيع الافتراضي
                </label>
                <div className="relative">
                  <input 
                    type="number" 
                    min="0"
                    className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 pl-12 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    value={pricing.salePrice}
                    onChange={(e) => setPricing({...pricing, salePrice: parseFloat(e.target.value) || 0})}
                  />
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">ج.م</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                  نسبة الضريبة (VAT)
                </label>
                <div className="relative">
                  <input 
                    type="number" 
                    min="0"
                    className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 pl-12 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    value={pricing.taxRate}
                    onChange={(e) => setPricing({...pricing, taxRate: parseFloat(e.target.value) || 0})}
                  />
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stock Info */}
          <div className="bg-card border border-border rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-black text-foreground mb-6 flex items-center gap-2">
              <Box size={18} className="text-primary" />
              المخزون والوحدات
            </h2>
            
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                  وحدة القياس
                </label>
                <select 
                  className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={basicInfo.unit}
                  onChange={(e) => setBasicInfo({...basicInfo, unit: e.target.value})}
                >
                  <option value="حبة">حبة / قطعة</option>
                  <option value="كرتونة">كرتونة</option>
                  <option value="لفة">لفة</option>
                  <option value="متر">متر</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                  الرصيد الافتتاحي (الكمية الحالية)
                </label>
                <input 
                  type="number" 
                  min="0"
                  className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={stock.initialQty}
                  onChange={(e) => setStock({...stock, initialQty: parseFloat(e.target.value) || 0})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                  المستودع الافتتاحي
                </label>
                <select 
                  className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={stock.warehouse}
                  onChange={(e) => setStock({...stock, warehouse: e.target.value})}
                >
                  <option value="المستودع الرئيسي">المستودع الرئيسي</option>
                  <option value="مستودع الفرع الأول">مستودع الفرع الأول</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                  حد إعادة الطلب (تنبيه عند النفاذ)
                </label>
                <input 
                  type="number" 
                  min="0"
                  className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={stock.minStockLevel}
                  onChange={(e) => setStock({...stock, minStockLevel: parseFloat(e.target.value) || 0})}
                />
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
