"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { useInventory } from "@/lib/inventory-store";

// ── Helpers ──────────────────────────────────────────────────────────────────
function Label({ children }: { children: React.ReactNode }) {
  return <label className="text-xs font-semibold text-muted-foreground block mb-1.5">{children}</label>;
}
function Input({ id, value, onChange, placeholder, type = "text" }: {
  id: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string;
}) {
  return (
    <input id={id} type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors placeholder:text-muted-foreground" />
  );
}
function Select({ id, value, onChange, options, placeholder }: {
  id: string; value: string; onChange: (v: string) => void;
  options: { id: number; name: string }[]; placeholder: string;
}) {
  return (
    <select id={id} value={value} onChange={e => onChange(e.target.value)}
      className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors appearance-none cursor-pointer">
      <option value="">{placeholder}</option>
      {options.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
    </select>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const idStr = String(params?.id ?? "");
  const productId = parseInt(idStr, 10);
  
  const { products, categories, brands, units, updateProduct, deleteProduct } = useInventory();
  
  const product = products.find(p => p.id === productId);

  const [form, setForm] = useState({
    name: "",
    barcode: "",
    description: "",
    imageUrl: "",
    categoryId: "",
    brandId: "",
    unitId: "",
    costPrice: "",
    salePrice: "",
    stockQuantity: "",
    minQuantity: "",
    isActive: true,
  });

  // Initialize form when product loads
  useEffect(() => {
    if (product) {
      setForm({
        name: product.name ?? "",
        barcode: product.barcode ?? "",
        description: product.description ?? "",
        imageUrl: product.imageUrl ?? "",
        categoryId: product.categoryId ? String(product.categoryId) : "",
        brandId: product.brandId ? String(product.brandId) : "",
        unitId: product.unitId ? String(product.unitId) : "",
        costPrice: String(product.costPrice ?? ""),
        salePrice: String(product.salePrice ?? ""),
        stockQuantity: String(product.stockQuantity ?? ""),
        minQuantity: String(product.minQuantity ?? ""),
        isActive: product.isActive ?? true,
      });
    }
  }, [product]);

  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = useCallback((key: string, val: string | boolean) => {
    setForm(f => ({ ...f, [key]: val }));
    setErrors(e => ({ ...e, [key]: undefined as unknown as string }));
  }, []);

  const cost = parseFloat(form.costPrice) || 0;
  const sale = parseFloat(form.salePrice) || 0;
  const margin = cost > 0 ? (((sale - cost) / cost) * 100).toFixed(1) : "0.0";
  const profit = (sale - cost).toFixed(2);

  const generateBarcode = () => set("barcode", "622" + String(Date.now()).slice(-10));

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "اسم الصنف مطلوب";
    if (!form.salePrice || parseFloat(form.salePrice) <= 0) errs.salePrice = "سعر البيع مطلوب";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setSaving(true);
    
    updateProduct(productId, {
      name: form.name,
      barcode: form.barcode,
      description: form.description,
      imageUrl: form.imageUrl,
      categoryId: form.categoryId ? Number(form.categoryId) : undefined,
      brandId: form.brandId ? Number(form.brandId) : undefined,
      unitId: form.unitId ? Number(form.unitId) : undefined,
      costPrice: cost,
      salePrice: sale,
      stockQuantity: parseFloat(form.stockQuantity) || 0,
      minQuantity: parseFloat(form.minQuantity) || 0,
      isActive: form.isActive,
    });
    
    await new Promise(r => setTimeout(r, 400));
    setSaving(false);
    router.push("/inventory/products");
  };

  const handleDelete = async () => {
    setDeleting(true);
    deleteProduct(productId);
    await new Promise(r => setTimeout(r, 300));
    router.push("/inventory/products");
  };

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <p className="text-muted-foreground text-sm">لم يتم العثور على الصنف</p>
        <Link href="/inventory/products" className="text-red text-sm font-bold hover:underline">← العودة للمخزون</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/inventory/products" className="w-9 h-9 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-bg3 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">تعديل الصنف</h1>
            <p className="text-sm text-muted-foreground mt-0.5">{product.name}</p>
          </div>
        </div>
        <button
          id="delete-product-btn"
          onClick={() => setShowDeleteConfirm(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-red/30 text-red text-sm font-semibold hover:bg-red/10 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
          حذف الصنف
        </button>
      </div>

      {/* Delete confirm */}
      {showDeleteConfirm && (
        <div className="bg-red/10 border border-red/30 rounded-xl p-4 flex items-center justify-between gap-4">
          <p className="text-sm text-red font-semibold">هل أنت متأكد من حذف هذا الصنف؟ لا يمكن التراجع.</p>
          <div className="flex gap-2 shrink-0">
            <button onClick={() => setShowDeleteConfirm(false)} className="px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:bg-bg3 transition-colors">إلغاء</button>
            <button id="confirm-delete-btn" onClick={handleDelete} disabled={deleting} className="px-4 py-2 rounded-lg bg-red text-white text-sm font-bold hover:bg-red-hot transition-colors disabled:opacity-60">
              {deleting ? "جاري الحذف..." : "تأكيد الحذف"}
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Form */}
        <div className="lg:col-span-2 space-y-5">
          {/* Basic Info */}
          <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <h2 className="text-sm font-bold text-foreground border-b border-border pb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-red rounded-full" />المعلومات الأساسية
            </h2>
            <div>
              <Label>اسم الصنف *</Label>
              <Input id="product-name" value={form.name} onChange={v => set("name", v)} placeholder="اسم الصنف" />
              {errors.name && <p className="text-xs text-red mt-1">{errors.name}</p>}
            </div>
            <div>
              <Label>الباركود</Label>
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <svg className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 5v14"/><path d="M8 5v14"/><path d="M12 5v14"/><path d="M17 5v14"/><path d="M21 5v14"/></svg>
                  <input id="product-barcode" type="text" value={form.barcode} onChange={e => set("barcode", e.target.value)} placeholder="الباركود" className="w-full bg-bg3 border border-border rounded-xl pr-10 pl-4 py-2.5 text-sm font-mono text-foreground focus:outline-none focus:border-red/50 transition-colors placeholder:text-muted-foreground" />
                </div>
                <button id="generate-barcode-btn" onClick={generateBarcode} type="button" className="px-4 py-2.5 rounded-xl bg-bg3 border border-border text-sm font-semibold text-muted-foreground hover:text-foreground hover:border-red/30 transition-colors whitespace-nowrap">توليد جديد</button>
              </div>
            </div>
            <div>
              <Label>الوصف</Label>
              <textarea id="product-description" value={form.description} onChange={e => set("description", e.target.value)} rows={3} placeholder="وصف الصنف" className="w-full bg-bg3 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-red/50 transition-colors placeholder:text-muted-foreground resize-none" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div><Label>الفئة</Label><Select id="product-category" value={form.categoryId} onChange={v => set("categoryId", v)} options={categories} placeholder="اختر الفئة" /></div>
              <div><Label>الماركة</Label><Select id="product-brand" value={form.brandId} onChange={v => set("brandId", v)} options={brands} placeholder="اختر الماركة" /></div>
              <div><Label>وحدة القياس</Label><Select id="product-unit" value={form.unitId} onChange={v => set("unitId", v)} options={units} placeholder="اختر الوحدة" /></div>
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <h2 className="text-sm font-bold text-foreground border-b border-border pb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-yellow rounded-full" />التسعير
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div><Label>سعر التكلفة (ج.م)</Label><Input id="product-cost" value={form.costPrice} onChange={v => set("costPrice", v)} placeholder="0.00" type="number" /></div>
              <div>
                <Label>سعر البيع (ج.م) *</Label>
                <Input id="product-sale" value={form.salePrice} onChange={v => set("salePrice", v)} placeholder="0.00" type="number" />
                {errors.salePrice && <p className="text-xs text-red mt-1">{errors.salePrice}</p>}
              </div>
            </div>
            {cost > 0 && sale > 0 && (
              <div className="bg-bg3 rounded-xl p-4 flex items-center gap-6">
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">صافي الربح</p>
                  <p className={`text-lg font-bold ${parseFloat(profit) >= 0 ? "text-green" : "text-red"}`}>{profit} ج.م</p>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">هامش الربح</p>
                  <p className={`text-lg font-bold ${parseFloat(margin) >= 0 ? "text-green" : "text-red"}`}>{margin}%</p>
                </div>
              </div>
            )}
          </div>

          {/* Stock */}
          <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <h2 className="text-sm font-bold text-foreground border-b border-border pb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-green rounded-full" />المخزون
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div><Label>الكمية الحالية</Label><Input id="product-stock" value={form.stockQuantity} onChange={v => set("stockQuantity", v)} placeholder="0" type="number" /></div>
              <div><Label>الحد الأدنى للتنبيه</Label><Input id="product-min-qty" value={form.minQuantity} onChange={v => set("minQuantity", v)} placeholder="0" type="number" /></div>
            </div>
          </div>
        </div>

        {/* Right: Image + Status */}
        <div className="space-y-5">
          <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <h2 className="text-sm font-bold text-foreground border-b border-border pb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-blue-400 rounded-full" />صورة الصنف
            </h2>
            <div className="w-full aspect-square rounded-xl bg-bg3 border border-dashed border-border flex items-center justify-center overflow-hidden">
              {form.imageUrl ? (
                <img src={form.imageUrl} alt="preview" className="w-full h-full object-contain p-2" onError={e => (e.currentTarget.style.display = "none")} />
              ) : (
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                  <span className="text-xs">لا توجد صورة</span>
                </div>
              )}
            </div>
            <div><Label>رابط الصورة (URL)</Label><Input id="product-image-url" value={form.imageUrl} onChange={v => set("imageUrl", v)} placeholder="https://..." /></div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <h2 className="text-sm font-bold text-foreground border-b border-border pb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-purple-400 rounded-full" />الحالة
            </h2>
            <div onClick={() => set("isActive", !form.isActive)} className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="text-sm font-semibold text-foreground">نشط</p>
                <p className="text-xs text-muted-foreground mt-0.5">الصنف مرئي ومتاح للبيع</p>
              </div>
              <div id="product-active-toggle" className={`relative w-11 h-6 rounded-full transition-colors ${form.isActive ? "bg-green" : "bg-border"}`}>
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${form.isActive ? "right-1" : "left-1"}`} />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <button
              id="save-product-btn"
              onClick={handleSave}
              disabled={saving}
              className="w-full py-3 rounded-xl bg-red text-white font-bold text-sm hover:bg-red-hot transition-all shadow-lg shadow-red/20 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {saving ? (
                <><svg className="animate-spin" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>جاري الحفظ...</>
              ) : (
                <><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>حفظ التعديلات</>
              )}
            </button>
            <Link href="/inventory/products" className="block w-full py-3 rounded-xl border border-border text-sm font-semibold text-muted-foreground hover:bg-bg3 transition-colors text-center">إلغاء</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
