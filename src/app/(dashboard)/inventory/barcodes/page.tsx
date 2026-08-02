"use client";

import { useState, useRef } from "react";
import {
  Printer, QrCode, Barcode, ArrowLeftRight, CalendarDays,
  RefreshCw, Download, Tag, ChevronDown,
} from "lucide-react";

// ─── Mock products ────────────────────────────────────────────────────────────
const PRODUCTS = [
  { id: 1, sku: "CIS-CBS110-24T",  name: "سويتش سيسكو 24 منفذ جيجابت",               price: 688 },
  { id: 2, sku: "APC-UPS-1200VA",  name: "منظم الكهرباء ومخزن طاقة APC 1200VA",     price: 480 },
  { id: 3, sku: "CABLE-CAT6-300M", name: "لفة كابل شبكة CAT6 نحاس نقي 300م",        price: 390 },
  { id: 4, sku: "DH-ANCAM-2MP",    name: "كاميرا داهوا أنالوج بدقة 2 ميجابكسل",    price: 85  },
  { id: 5, sku: "HK-IPCAM-4MP",    name: "كاميرا هكفيجن IP بدقة 4 ميجابكسل",      price: 220 },
  { id: 6, sku: "TPL-ARCHER-AX23", name: "راوتر تي بي لينك Archer AX23 WiFi 6",    price: 279 },
];

const COMPANY_NAME = "أكسون لتوزيع الأجهزة";

// ─── Label Preview ────────────────────────────────────────────────────────────
function LabelPreview({
  product,
  showCompany,
  showName,
  showPrice,
  showSerial,
  labelType,
  cols,
  rows,
}: {
  product: (typeof PRODUCTS)[0] | null;
  showCompany: boolean;
  showName: boolean;
  showPrice: boolean;
  showSerial: boolean;
  labelType: "barcode" | "qr";
  cols: number;
  rows: number;
}) {
  const count = Math.min(cols * rows, 12);

  if (!product) {
    return (
      <div className="flex-1 flex items-center justify-center text-muted-foreground text-sm font-semibold">
        اختر صنفاً لمعاينة الملصق
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto p-2">
      <div
        className="grid gap-1"
        style={{ gridTemplateColumns: `repeat(${Math.min(cols, 4)}, 1fr)` }}
      >
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="bg-white border border-gray-300 rounded p-1.5 flex flex-col items-center gap-0.5 text-black"
            style={{ minWidth: 80 }}
          >
            {showCompany && (
              <p className="text-[6px] font-black text-center leading-tight truncate w-full">
                {COMPANY_NAME}
              </p>
            )}
            {showName && (
              <p className="text-[5px] font-semibold text-center leading-tight line-clamp-2 w-full">
                {product.name}
              </p>
            )}

            {/* Barcode / QR visual */}
            {labelType === "barcode" ? (
              <div className="flex items-end gap-px my-0.5 h-6">
                {product.sku.split("").map((_, j) => (
                  <div
                    key={j}
                    className="bg-black"
                    style={{
                      width: j % 3 === 0 ? 2 : 1,
                      height: j % 5 === 0 ? 18 : 14,
                    }}
                  />
                ))}
              </div>
            ) : (
              <div className="grid my-0.5" style={{ gridTemplateColumns: "repeat(5,1fr)", gap: 1 }}>
                {Array.from({ length: 25 }).map((_, j) => (
                  <div
                    key={j}
                    className={`w-1.5 h-1.5 ${
                      [0,1,2,5,7,10,12,14,17,22,23,24].includes(j) ||
                      Math.random() > 0.6
                        ? "bg-black"
                        : "bg-white"
                    }`}
                  />
                ))}
              </div>
            )}

            <p className="text-[5px] font-mono tracking-widest">{product.sku}</p>

            {showPrice && (
              <p className="text-[6px] font-black text-center">
                {product.price.toLocaleString("ar-EG")} ج.م
              </p>
            )}
            {showSerial && (
              <p className="text-[5px] text-gray-500 text-center">
                #{String(i + 1).padStart(4, "0")}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function BarcodesPage() {
  const [activeTab, setActiveTab]     = useState<"design" | "history">("design");
  const [dateFrom, setDateFrom]       = useState("");
  const [dateTo, setDateTo]           = useState("");

  // Form state
  const [labelType, setLabelType]     = useState<"barcode" | "qr">("barcode");
  const [selectedId, setSelectedId]   = useState<number>(1);
  const [labelW, setLabelW]           = useState(75);
  const [labelH, setLabelH]           = useState(18);
  const [cols, setCols]               = useState(5);
  const [rowsCount, setRowsCount]     = useState(12);
  const [fontSize, setFontSize]       = useState(9);
  const [barcodeH, setBarcodeH]       = useState(12);
  const [showCompany, setShowCompany] = useState(true);
  const [showName, setShowName]       = useState(true);
  const [showPrice, setShowPrice]     = useState(true);
  const [showSerial, setShowSerial]   = useState(true);
  const [generated, setGenerated]     = useState(false);

  const selectedProduct = PRODUCTS.find(p => p.id === selectedId) ?? null;

  return (
    <div
      className="space-y-5 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500"
      dir="rtl"
    >
      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <QrCode size={24} className="text-primary" />
            إدارة ملصقات الباركود والـ QR Code
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            عرض وتصميم وتوليد ملصقات الباركود والـ QR لكل الأصناف أو الأصناف المختارة بالكامل
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center bg-bg3 border border-border rounded-xl p-1.5 px-4 text-sm font-semibold shadow-inner gap-2">
            <CalendarDays size={15} className="text-muted-foreground" />
            <span className="text-muted-foreground">الفترة:</span>
            <span className="text-primary cursor-pointer hover:underline font-bold">تصفية سريعة</span>
            <span className="text-border">|</span>
            <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)}
              className="bg-transparent text-xs font-bold text-foreground focus:outline-none w-28" />
            <ArrowLeftRight size={13} className="text-muted-foreground" />
            <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)}
              className="bg-transparent text-xs font-bold text-foreground focus:outline-none w-28" />
          </div>
          <button className="flex items-center gap-2 bg-primary hover:bg-red-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
            كافة الفروع والمستودعات
          </button>
        </div>
      </div>

      {/* ── Tabs ───────────────────────────────────────────────── */}
      <div className="flex gap-1 bg-bg3/50 border border-border rounded-xl p-1 w-fit">
        {[
          { key: "design",  label: "طباعة وتصميم الملصقات",        icon: <Tag size={14} /> },
          { key: "history", label: "سجل وتحميل الباركود للأصناف",  icon: <Download size={14} /> },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as "design" | "history")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${
              activeTab === tab.key
                ? "bg-primary text-white shadow-md shadow-primary/25"
                : "text-muted-foreground hover:text-foreground hover:bg-bg3"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Design Tab ─────────────────────────────────────────── */}
      {activeTab === "design" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* ── Right: Options ── */}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-5 order-1 lg:order-1">
            <h2 className="text-base font-black text-foreground flex items-center gap-2 border-b border-border pb-3">
              <Tag size={16} className="text-primary" />
              خيارات وتحديد الأصناف
            </h2>

            {/* Label type */}
            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground uppercase tracking-wide">
                طريقة التصنيف
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { val: "barcode", label: "باركود", icon: <Barcode size={16} /> },
                  { val: "qr",      label: "QR Code", icon: <QrCode size={16} /> },
                ].map(opt => (
                  <button
                    key={opt.val}
                    onClick={() => setLabelType(opt.val as "barcode" | "qr")}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-bold transition-all ${
                      labelType === opt.val
                        ? "bg-primary/10 text-primary border-primary/40"
                        : "border-border text-muted-foreground hover:bg-bg3"
                    }`}
                  >
                    {opt.icon} {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Product select */}
            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground uppercase tracking-wide">
                صنف محدد (قرئ)
              </label>
              <div className="relative">
                <select
                  value={selectedId}
                  onChange={e => setSelectedId(Number(e.target.value))}
                  className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none"
                >
                  {PRODUCTS.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.sku})
                    </option>
                  ))}
                </select>
                <ChevronDown size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              </div>
            </div>

            {/* Product name (read-only) */}
            <div className="space-y-1.5">
              <label className="text-xs font-black text-muted-foreground uppercase tracking-wide">
                اسم الصنف
              </label>
              <input
                readOnly
                value={selectedProduct?.name ?? ""}
                className="w-full bg-bg3/30 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-muted-foreground focus:outline-none"
              />
            </div>

            {/* Dimensions grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "عرض الملصق (مم)",     val: labelW,    set: setLabelW },
                { label: "ارتفاع الملصق (مم)",  val: labelH,    set: setLabelH },
                { label: "عدد الملصقات بالسطر", val: cols,      set: setCols },
                { label: "عدد السطور",           val: rowsCount, set: setRowsCount },
                { label: "حجم الخط (أصلي)",     val: fontSize,  set: setFontSize },
                { label: "ارتفاع الرمز (مم)",   val: barcodeH,  set: setBarcodeH },
              ].map(field => (
                <div key={field.label} className="space-y-1.5">
                  <label className="text-xs font-black text-muted-foreground">{field.label}</label>
                  <input
                    type="number"
                    min={1}
                    value={field.val}
                    onChange={e => field.set(Number(e.target.value))}
                    className="w-full bg-bg3/50 border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-center"
                  />
                </div>
              ))}
            </div>

            {/* Checkboxes */}
            <div className="space-y-2">
              <label className="text-xs font-black text-muted-foreground uppercase tracking-wide">
                بيانات الملصق المرسومة
              </label>
              <div className="bg-bg3/30 border border-border rounded-xl p-4 space-y-2.5">
                {[
                  { label: `إظهار اسم الشركة (${COMPANY_NAME})`, val: showCompany, set: setShowCompany },
                  { label: "إظهار اسم المنتج",                    val: showName,    set: setShowName },
                  { label: "إظهار السعر",                         val: showPrice,   set: setShowPrice },
                  { label: "إظهار رقم التسلسل",                   val: showSerial,  set: setShowSerial },
                ].map(cb => (
                  <label key={cb.label} className="flex items-center gap-3 cursor-pointer group">
                    <div
                      onClick={() => cb.set(!cb.val)}
                      className={`w-4 h-4 rounded flex items-center justify-center border-2 transition-all shrink-0 ${
                        cb.val
                          ? "bg-primary border-primary"
                          : "border-border group-hover:border-primary/50"
                      }`}
                    >
                      {cb.val && (
                        <svg viewBox="0 0 10 8" className="w-2.5 h-2.5 fill-white">
                          <path d="M1 4l2.5 2.5L9 1" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                        </svg>
                      )}
                    </div>
                    <span className="text-sm font-semibold text-foreground">{cb.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Generate button */}
            <button
              onClick={() => setGenerated(true)}
              className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-red-700 text-white py-3 rounded-xl font-black text-sm shadow-md shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all"
            >
              <RefreshCw size={15} />
              توليد وتهيئة الملصقات
            </button>
          </div>

          {/* ── Left: Preview ── */}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col gap-4 order-2 lg:order-2">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="text-base font-black text-foreground flex items-center gap-2">
                <QrCode size={16} className="text-primary" />
                المعاينة الحية للملصقات المجهزة
              </h2>
              {generated && (
                <button
                  className="flex items-center gap-2 bg-primary hover:bg-red-700 text-white px-4 py-2 rounded-xl text-xs font-black shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5"
                >
                  <Printer size={14} />
                  طباعة الآن
                </button>
              )}
            </div>

            {/* Preview area */}
            <div className="flex-1 min-h-[420px] bg-white dark:bg-gray-100 border-2 border-dashed border-border rounded-xl overflow-auto flex flex-col">
              {generated ? (
                <LabelPreview
                  product={selectedProduct}
                  showCompany={showCompany}
                  showName={showName}
                  showPrice={showPrice}
                  showSerial={showSerial}
                  labelType={labelType}
                  cols={cols}
                  rows={rowsCount}
                />
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center gap-3 text-gray-400 p-6">
                  <QrCode size={48} className="opacity-20" />
                  <p className="text-sm font-semibold text-center">
                    اضغط على &quot;توليد وتهيئة الملصقات&quot; لمعاينة الملصقات
                  </p>
                </div>
              )}
            </div>

            {/* Info bar */}
            {generated && selectedProduct && (
              <div className="grid grid-cols-3 gap-3 pt-1">
                {[
                  { label: "الصنف", val: selectedProduct.sku },
                  { label: "إجمالي الملصقات", val: cols * rowsCount },
                  { label: "نوع الرمز", val: labelType === "barcode" ? "Barcode" : "QR Code" },
                ].map(info => (
                  <div key={info.label} className="bg-bg3/50 border border-border rounded-xl p-3 text-center">
                    <p className="text-[10px] font-bold text-muted-foreground">{info.label}</p>
                    <p className="text-sm font-black text-foreground mt-1">{info.val}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── History Tab ────────────────────────────────────────── */}
      {activeTab === "history" && (
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-5 border-b border-border bg-bg3/20">
            <h2 className="font-black text-foreground flex items-center gap-2">
              <Download size={16} className="text-primary" />
              سجل وتحميل الباركود للأصناف
            </h2>
            <p className="text-xs text-muted-foreground mt-1 font-semibold">
              تحميل ملصقات الباركود والـ QR المُولَّدة مسبقاً لكل الأصناف
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right">
              <thead className="bg-bg3/50 border-b border-border">
                <tr>
                  {["رمز SKU", "اسم الصنف", "نوع الرمز", "عدد الملصقات", "تاريخ التوليد", "تحميل"].map(h => (
                    <th key={h} className="px-5 py-3.5 text-[11px] font-black text-muted-foreground uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {PRODUCTS.map(p => (
                  <tr key={p.id} className="hover:bg-bg3/30 transition-colors group">
                    <td className="px-5 py-4 font-mono text-xs font-black text-primary">{p.sku}</td>
                    <td className="px-5 py-4 font-bold text-foreground max-w-[200px] truncate">{p.name}</td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/25">
                        <Barcode size={10} /> Barcode
                      </span>
                    </td>
                    <td className="px-5 py-4 font-bold text-foreground">60</td>
                    <td className="px-5 py-4 text-xs font-semibold text-muted-foreground" dir="ltr">
                      2026-06-30
                    </td>
                    <td className="px-5 py-4">
                      <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-primary/30 text-xs font-bold text-primary hover:bg-primary/10 transition-colors">
                        <Download size={12} /> PDF
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-border flex items-center justify-between text-xs font-bold text-muted-foreground bg-bg3/10">
            <span>عرض من 1 إلى {PRODUCTS.length} من أصل {PRODUCTS.length} سجل</span>
          </div>
        </div>
      )}
    </div>
  );
}
