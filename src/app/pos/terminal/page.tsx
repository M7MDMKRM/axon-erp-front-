"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Search, ShoppingCart, Plus, Minus, Trash2, X,
  ChevronDown, Barcode, LayoutGrid, Tag,
  CreditCard, Banknote, LogOut, Package, ZapIcon,
  Image as ImageIcon, User, MonitorSmartphone, Clock, Maximize, Bell, Check, Store, Receipt
} from "lucide-react";

// ─── Mock Data ─────────────────────────────────────────────────────────────
const CATEGORIES = [
  { id: "all", label: "كل الأقسام", icon: <LayoutGrid size={16} /> },
  { id: "network", label: "شبكات ومعدات", icon: <ZapIcon size={16} /> },
  { id: "power", label: "طاقة وكهرباء", icon: <Banknote size={16} /> },
  { id: "security", label: "كاميرات وأمن", icon: <Tag size={16} /> },
  { id: "accessories", label: "إكسسوارات", icon: <Package size={16} /> },
];

const PRODUCTS = [
  { id: 1, name: "كاميرا هيكفيجن داريا داريا 4 ميجابكسل", sku: "CAM-HK-04MP", price: 220, stock: 45, category: "security", image: null },
  { id: 2, name: "كاميرا هيكفيجن IP بلت 4 ميجابكسل", sku: "CAM-IP-4MP", price: 85, stock: 102, category: "security", image: null },
  { id: 3, name: "راوتر تي بي لينك Archer AX24 Wifi 6", sku: "RT-TP-AX24", price: 270, stock: 43, category: "network", image: null },
  { id: 4, name: "سويتش سيسكو 24 منفذ جيجابت", sku: "SW-CS-24GE", price: 820, stock: 175, category: "network", image: null },
  { id: 5, name: "منظم كهرباء ومخزن طاقة APC 1200VA", sku: "UPS-APC-1200", price: 480, stock: 181, category: "power", image: null },
  { id: 6, name: "كابل Cat6 للشبكات (رول 305م)", sku: "CBL-CAT6-305", price: 350, stock: 28, category: "accessories", image: null },
  { id: 7, name: "نقطة وصول لاسلكي Ubiquiti UniFi", sku: "AP-UB-UNIFI", price: 650, stock: 15, category: "network", image: null },
  { id: 8, name: "كاميرا داهوا 2 ميجابكسل أنالوج", sku: "CAM-DH-2MP", price: 160, stock: 67, category: "security", image: null },
];

// ─── Types ──────────────────────────────────────────────────────────────────
type CartItem = {
  id: number;
  name: string;
  sku: string;
  price: number;
  qty: number;
  stock: number;
};

// ─── Product Card ────────────────────────────────────────────────────────────
function ProductCard({ product, onAdd }: { product: typeof PRODUCTS[0]; onAdd: () => void }) {
  return (
    <div 
      onClick={onAdd}
      className="bg-white dark:bg-[#1a1a1a] rounded-xl border border-gray-200 dark:border-white/5 shadow-sm hover:shadow-md hover:border-primary/50 dark:hover:border-primary/30 transition-all duration-200 group overflow-hidden flex flex-col h-64 relative cursor-pointer"
    >
      {/* Stock Badge */}
      <div className="absolute top-3 left-3 bg-primary/10 text-primary px-2 py-0.5 rounded text-[10px] font-bold z-10">
        متوفر: {product.stock}
      </div>

      {/* Image Area */}
      <div className="flex-1 bg-white dark:bg-[#111] flex items-center justify-center relative">
        <div className="text-gray-200 dark:text-gray-700">
           <ImageIcon size={48} strokeWidth={1} /> 
        </div>
      </div>

      {/* Info */}
      <div className="p-3 border-t border-gray-50 dark:border-white/5 flex flex-col gap-1 bg-white dark:bg-[#1a1a1a]">
        <p className="text-xs font-bold text-gray-800 dark:text-gray-200 leading-tight line-clamp-1 truncate" title={product.name}>{product.name}</p>
        <p className="text-[10px] text-gray-400 dark:text-gray-500 font-mono">{product.sku}</p>
        
        <div className="flex items-center justify-between mt-2">
          <button
            onClick={(e) => { e.stopPropagation(); onAdd(); }}
            className="w-7 h-7 flex items-center justify-center bg-gray-50 dark:bg-white/5 text-gray-500 hover:bg-primary hover:text-white rounded transition-colors"
          >
            <ShoppingCart size={13} />
          </button>
          <span className="text-sm font-black text-primary">{product.price.toFixed(2)} ج.م</span>
        </div>
      </div>
    </div>
  );
}

// ─── Main POS Page ───────────────────────────────────────────────────────────
export default function POSTerminalPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [discount, setDiscount] = useState(0);
  const [showPayModal, setShowPayModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card">("cash");

  // Filter products
  const filtered = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesSearch = search === "" ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.sku.toLowerCase().includes(search.toLowerCase());
      const matchesCat = activeCategory === "all" || p.category === activeCategory;
      return matchesSearch && matchesCat;
    });
  }, [search, activeCategory]);

  const addToCart = (product: typeof PRODUCTS[0]) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        if (existing.qty >= product.stock) return prev;
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { id: product.id, name: product.name, sku: product.sku, price: product.price, qty: 1, stock: product.stock }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.id !== id) return i;
      const newQty = i.qty + delta;
      if (newQty <= 0) return i;
      if (newQty > i.stock) return i;
      return { ...i, qty: newQty };
    }));
  };

  const removeFromCart = (id: number) => setCart(prev => prev.filter(i => i.id !== id));

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discountAmount = (subtotal * discount) / 100;
  const total = subtotal - discountAmount;

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-[#0d0d0d] font-sans" dir="rtl">

      {/* ── TOP NAV BAR ─────────────────────────────────────────────── */}
      <div className="h-14 bg-[#1a1c23] flex items-center justify-between px-4 shrink-0 border-b border-black/20 shadow-sm z-10">
        
        {/* Left Side Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => router.push("/dashboard")}
            className="flex items-center gap-2 px-4 py-1.5 bg-red hover:bg-red-hot text-white text-[11px] font-bold rounded-md transition-colors"
          >
            <X size={14} />
            إغلاق الوردية (F8)
          </button>
          
          <button className="flex items-center gap-2 px-4 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-bold rounded-md transition-colors">
            <Clock size={14} />
            الطلبات المعلقة
          </button>
          
          <button 
            onClick={() => router.push("/dashboard")}
            className="flex items-center gap-2 px-4 py-1.5 bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold rounded-md transition-colors"
          >
            <LogOut size={14} />
            إغلاق شاشة البيع
          </button>
        </div>

        {/* Center Badges */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-black/30 border border-white/5 rounded-md px-3 py-1.5 text-[11px] font-bold text-gray-300">
            <span className="w-2 h-2 bg-primary rounded-full shadow-[0_0_8px_rgba(194,16,42,0.8)]"></span>
            متصل بالخادم
          </div>
          <div className="flex items-center gap-2 bg-black/30 border border-white/5 rounded-md px-3 py-1.5 text-[11px] font-bold text-gray-300">
            <Store size={12} className="text-primary" />
            مستودع: المستودع الرئيسي
          </div>
          <div className="flex items-center gap-2 bg-black/30 border border-white/5 rounded-md px-3 py-1.5 text-[11px] font-bold text-gray-300">
            <User size={12} className="text-primary" />
            الكاشير: المدير العام
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
            <Bell size={16} />
          </button>
          <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
            <Maximize size={16} />
          </button>
          <div className="flex items-center gap-2 bg-primary text-white text-[11px] font-bold px-4 py-1.5 rounded-md shadow-sm">
            <MonitorSmartphone size={14} />
            شاشة نقطة البيع (POS)
          </div>
        </div>
      </div>

      {/* ── BODY ────────────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">

        {/* ── LEFT: Products ────────────────────────────────────────── */}
        <div className="flex-1 flex flex-col overflow-hidden bg-[#f8f9fc] dark:bg-black/20">

          {/* Search Bar */}
          <div className="p-4 bg-white dark:bg-[#111] border-b border-gray-200 dark:border-white/5">
            <div className="relative">
              <Search size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-primary" />
              <Barcode size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="ابحث بالاسم، كود المنتج SKU، أو مسح الباركود باستخدام أداة المسح الضوئي [F3]"
                className="w-full bg-white dark:bg-[#1a1a1a] border border-primary/40 rounded-lg py-2.5 pr-10 pl-10 text-sm text-right text-gray-800 dark:text-gray-200 placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="px-4 py-3 bg-white dark:bg-[#111] border-b border-gray-200 dark:border-white/5 flex items-center gap-2 overflow-x-auto shadow-sm z-0">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-2 rounded-md text-[11px] font-bold whitespace-nowrap transition-all border ${
                  activeCategory === cat.id
                    ? "bg-primary text-white border-primary shadow-sm"
                    : "bg-white dark:bg-white/5 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/10"
                }`}
              >
                {cat.icon}
                {cat.label}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 content-start">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} onAdd={() => addToCart(product)} />
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
                <Package size={48} className="text-gray-300 dark:text-gray-700 mb-3" />
                <p className="text-sm font-bold text-gray-400 dark:text-gray-600">لا توجد منتجات مطابقة</p>
              </div>
            )}
          </div>
        </div>

        {/* ── RIGHT: Cart ───────────────────────────────────────────── */}
        <div className="w-[360px] shrink-0 bg-white dark:bg-[#111] border-r border-gray-200 dark:border-white/5 flex flex-col shadow-xl z-20">

          {/* Customer Select */}
          <div className="p-4 border-b border-gray-200 dark:border-white/5 bg-gray-50 dark:bg-black/20">
            <label className="text-[10px] font-bold text-gray-500 mb-1.5 block">الزبون / العميل الحالي</label>
            <div className="relative">
              <User size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <select className="w-full bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-white/10 rounded-md py-2 pr-9 pl-3 text-[11px] font-bold text-gray-800 dark:text-gray-200 focus:outline-none focus:border-primary appearance-none cursor-pointer">
                <option>-- زبون نقدي عام --</option>
              </select>
              <ChevronDown size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#fcfcfc] dark:bg-[#0d0d0d]">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 flex items-center justify-center mb-5">
                  <ShoppingCart size={32} className="text-gray-300 dark:text-gray-600" />
                </div>
                <p className="text-sm font-bold text-gray-600 dark:text-gray-400 mb-1">سلة المشتريات فارغة تماماً</p>
                <p className="text-[11px] text-gray-400 dark:text-gray-500">الرجاء تحديد الأصناف لإضافتها للفاتورة الحالية</p>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.id} className="bg-white dark:bg-[#1a1a1a] rounded-lg p-3 border border-gray-200 dark:border-white/5 shadow-sm">
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-xs font-bold text-gray-800 dark:text-gray-200 text-right leading-tight line-clamp-2 pl-4">{item.name}</p>
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red transition-colors shrink-0">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-black text-primary">{(item.price * item.qty).toFixed(2)} ج.م</p>
                    <div className="flex items-center gap-1 bg-gray-50 dark:bg-white/5 rounded-md border border-gray-200 dark:border-white/10 p-0.5">
                      <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 rounded bg-white dark:bg-white/10 border border-gray-200 dark:border-white/5 flex items-center justify-center hover:bg-gray-100 hover:text-primary transition-colors shadow-sm">
                        <Plus size={12} />
                      </button>
                      <span className="text-xs font-bold w-6 text-center text-gray-800 dark:text-gray-200">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 rounded bg-white dark:bg-white/10 border border-gray-200 dark:border-white/5 flex items-center justify-center hover:bg-gray-100 hover:text-red transition-colors shadow-sm">
                        <Minus size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer */}
          <div className="bg-white dark:bg-[#111] border-t border-gray-200 dark:border-white/5 p-4 flex flex-col gap-4 shadow-[0_-4px_15px_rgba(0,0,0,0.03)] z-10">
            
            {/* Totals Breakdown */}
            <div className="space-y-2.5 text-[11px] font-bold text-gray-500 dark:text-gray-400 px-2">
              <div className="flex justify-between">
                <span>المجموع الفرعي (شامل الخصم):</span>
                <span className="text-gray-800 dark:text-gray-200 font-black">{subtotal.toFixed(2)} ج.م</span>
              </div>
              <div className="flex justify-between">
                <span>الضريبة المضافة للقطاعات:</span>
                <span className="text-gray-800 dark:text-gray-200 font-black">0.00 ج.م</span>
              </div>
              <div className="flex justify-between items-center">
                <span>خصم إضافي مباشر:</span>
                <div className="flex items-center gap-1 w-16">
                   <input
                     type="number"
                     min={0}
                     value={discount}
                     onChange={e => setDiscount(Math.max(0, Number(e.target.value)))}
                     className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded px-2 py-1 text-[10px] text-center focus:outline-none focus:border-primary"
                   />
                </div>
              </div>
            </div>

            {/* Total Box */}
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 flex items-center justify-between">
              <span className="text-[13px] font-bold text-primary flex items-center gap-1.5">
                <Banknote size={16} />
                إجمالي الفاتورة
              </span>
              <span className="text-xl font-black text-primary">{total.toFixed(2)} ج.م</span>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2">
              <button className="col-span-1 py-3 rounded-md bg-gray-100 hover:bg-gray-200 dark:bg-white/5 dark:hover:bg-white/10 text-gray-700 dark:text-gray-300 text-[11px] font-bold transition-colors flex items-center justify-center gap-1.5">
                <Clock size={14} />
                تعليق الطلب
              </button>
              <button className="col-span-1 py-3 rounded-md bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 text-[11px] font-bold transition-colors flex items-center justify-center gap-1.5">
                <Receipt size={14} />
                إرسال وطباعة (F11)
              </button>
            </div>

            <button
              onClick={() => cart.length > 0 && setShowPayModal(true)}
              disabled={cart.length === 0}
              className="w-full py-4 rounded-md bg-gray-200 dark:bg-white/10 text-gray-500 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-white/20 transition-colors text-sm font-black"
              style={{ backgroundColor: cart.length > 0 ? '#111' : '', color: cart.length > 0 ? 'white' : '' }}
            >
              دفع وإنهاء (F12)
            </button>
          </div>
        </div>
      </div>

      {/* ── PAYMENT MODAL ──────────────────────────────────────────── */}
      {showPayModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#1a1a1a] rounded-xl shadow-2xl w-full max-w-md border border-gray-200 dark:border-white/10 overflow-hidden" dir="rtl">
            <div className="p-5 border-b border-gray-200 dark:border-white/10 flex items-center justify-between bg-gray-50 dark:bg-white/5">
              <h2 className="text-base font-black text-gray-800 dark:text-gray-200 flex items-center gap-2">
                <CreditCard size={18} className="text-primary" />
                إتمام عملية الدفع
              </h2>
              <button onClick={() => setShowPayModal(false)} className="text-gray-400 hover:text-red transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="text-center bg-primary/5 rounded-xl p-6 border border-primary/10">
                <p className="text-[11px] font-bold text-primary mb-1">المبلغ المستحق للدفع</p>
                <p className="text-4xl font-black text-primary">{total.toFixed(2)} ج.م</p>
              </div>

              {/* Payment Method */}
              <div className="space-y-3">
                <label className="text-[11px] font-bold text-gray-500">طريقة الدفع</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setPaymentMethod("cash")}
                    className={`py-4 rounded-lg border flex flex-col items-center gap-2 font-bold text-xs transition-all ${
                      paymentMethod === "cash"
                        ? "border-primary bg-primary/10 text-primary shadow-sm"
                        : "border-gray-200 dark:border-white/10 text-gray-500 dark:text-gray-400 hover:border-gray-300"
                    }`}
                  >
                    <Banknote size={20} />
                    دفع نقدي (Cash)
                  </button>
                  <button
                    onClick={() => setPaymentMethod("card")}
                    className={`py-4 rounded-lg border flex flex-col items-center gap-2 font-bold text-xs transition-all ${
                      paymentMethod === "card"
                        ? "border-primary bg-primary/10 text-primary shadow-sm"
                        : "border-gray-200 dark:border-white/10 text-gray-500 dark:text-gray-400 hover:border-gray-300"
                    }`}
                  >
                    <CreditCard size={20} />
                    بطاقة بنكية (Card)
                  </button>
                </div>
              </div>

              {/* Confirm */}
              <button
                onClick={() => {
                  setCart([]);
                  setDiscount(0);
                  setShowPayModal(false);
                }}
                className="w-full py-4 bg-primary hover:bg-primary/90 text-white font-black text-sm rounded-lg transition-all shadow-md flex items-center justify-center gap-2 mt-4"
              >
                <Check size={18} />
                تأكيد الدفع وطباعة الفاتورة
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
