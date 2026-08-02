"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Package, CheckCircle, Box, AlertTriangle, 
  Search, Printer, Download, Copy, Plus, Filter,
  MoreVertical, Edit, Trash2, Eye, QrCode, ArrowLeftRight, Calendar
} from "lucide-react";

// Mock Data
const PRODUCTS = [
  { id: 1, name: "لفة كابل شبكة CAT6 نحاس نقي 300م", sku: "CABLE-CAT6-300M", barcode: "6921234567895", category: "إكسسوار وكابلات", brand: "عام", purchase: "280.00 ج.م", sale: "390.00 ج.م", stock: "123.0 لفة", status: "نشط" },
  { id: 2, name: "منظم كهرباء ومخزن طاقة APC 1200VA", sku: "APC-UPS-1200VA", barcode: "6921234567894", category: "UPS", brand: "APC", purchase: "320.00 ج.م", sale: "480.00 ج.م", stock: "178.0 حبة", status: "نشط" },
  { id: 3, name: "سويتش سيسكو 24 منفذ جيجابت", sku: "CIS-CBS110-24T", barcode: "6921234567893", category: "سويتشات", brand: "Cisco", purchase: "460.00 ج.م", sale: "688.00 ج.م", stock: "82.0 حبة", status: "نشط" },
  { id: 4, name: "راوتر تي بي لينك Archer AX23 WiFi 6", sku: "TPL-ARCHER-AX23", barcode: "6921234567892", category: "راوترات", brand: "TP-Link", purchase: "180.00 ج.م", sale: "279.00 ج.م", stock: "12.0 حبة", status: "نشط" },
  { id: 5, name: "كاميرا داهوا أنالوج بدقة 2 ميجابكسل", sku: "DH-HAC-2MP", barcode: "6921234567891", category: "Analog", brand: "Dahua", purchase: "50.00 ج.م", sale: "85.00 ج.م", stock: "151.0 حبة", status: "نشط" },
  { id: 6, name: "كاميرا هكفيجن IP بدقة 4 ميجابكسل", sku: "HK-IPCAM-4MP", barcode: "6921234567890", category: "IP كاميرات", brand: "Hikvision", purchase: "150.00 ج.م", sale: "220.00 ج.م", stock: "201.0 حبة", status: "نشط" },
];

function StatCard({ title, value, icon: Icon, color }: any) {
  let colorClass = "text-primary bg-primary/10";
  if (color === "green") colorClass = "text-emerald-500 bg-emerald-500/10";
  if (color === "blue") colorClass = "text-blue-500 bg-blue-500/10";
  if (color === "red") colorClass = "text-red bg-red/10";
  if (color === "purple") colorClass = "text-purple-500 bg-purple-500/10";
  if (color === "yellow") colorClass = "text-amber-500 bg-amber-500/10";

  return (
    <div className="bg-card border border-border rounded-2xl p-5 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group flex justify-between items-center relative overflow-hidden">
      <div className="text-right flex-1">
        <p className="text-sm font-bold text-muted-foreground">{title}</p>
        <p className="text-3xl font-black text-foreground mt-2">{value}</p>
      </div>
      <div className={`p-4 rounded-xl ${colorClass} group-hover:scale-110 transition-transform`}>
        <Icon size={28} strokeWidth={2.5} />
      </div>
      {/* Decorative edge line */}
      <div className={`absolute top-0 right-0 h-full w-1 bg-transparent transition-colors ${color === 'red' ? 'group-hover:bg-red-500' : color === 'green' ? 'group-hover:bg-emerald-500' : color === 'blue' ? 'group-hover:bg-blue-500' : color === 'yellow' ? 'group-hover:bg-amber-500' : color === 'purple' ? 'group-hover:bg-purple-500' : 'group-hover:bg-primary'}`}></div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-foreground">قائمة الأصناف</h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">عرض وإدارة قائمة المنتجات والأجهزة المتاحة في النظام والتسعير الخاص بها</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center bg-bg3 border border-border rounded-xl p-1.5 px-4 text-sm font-semibold shadow-inner">
            <Calendar size={16} className="text-muted-foreground ml-2" />
            <span className="text-muted-foreground ml-2">الفترة:</span>
            <span className="text-primary mr-1 cursor-pointer hover:underline">تصفية سريعة</span>
            <span className="mx-3 text-border">|</span>
            <span className="text-muted-foreground mx-2 cursor-pointer hover:text-foreground transition-colors">من تاريخ</span>
            <ArrowLeftRight size={14} className="text-muted-foreground mx-1" />
            <span className="text-muted-foreground mx-2 cursor-pointer hover:text-foreground transition-colors">إلى تاريخ</span>
          </div>
          <button className="bg-primary text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-bold shadow-md hover:bg-primary/90 hover:-translate-y-0.5 transition-all">
            كافة الفروع والمستودعات
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard title="إجمالي الأصناف" value="6" icon={Package} color="green" />
        <StatCard title="الأصناف النشطة" value="6" icon={CheckCircle} color="green" />
        <StatCard title="إجمالي السلع المخزنة" value="850.0" icon={Box} color="purple" />
        <StatCard title="أصناف أوشكت على النفاذ" value="0.0" icon={AlertTriangle} color="green" />
      </div>

      {/* Table Section */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">
        
        {/* Actions Toolbar */}
        <div className="p-5 border-b border-border flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-bg3/20">
          <div className="flex flex-wrap gap-3 w-full lg:w-auto">
            <Link href="/inventory/products/new" className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl font-bold shadow-md hover:bg-primary/90 hover:-translate-y-0.5 transition-all text-sm">
              <Plus size={16} strokeWidth={3} />
              إضافة صنف جديد
            </Link>
            <button className="flex items-center gap-2 px-4 py-2 bg-bg1 border border-border text-foreground rounded-xl font-bold shadow-sm hover:bg-bg3 transition-colors text-sm">
              <QrCode size={16} />
              طباعة ملصقات الباركود
            </button>
            <button className="flex items-center gap-2 p-2 px-3 border border-border rounded-xl hover:bg-bg3 transition-colors">
              <Filter size={16} className="text-muted-foreground" />
            </button>
            <select className="bg-bg1 border border-border rounded-xl px-4 py-2 text-sm font-semibold outline-none focus:border-primary min-w-[140px]">
              <option>كل الأقسام</option>
            </select>
            <select className="bg-bg1 border border-border rounded-xl px-4 py-2 text-sm font-semibold outline-none focus:border-primary min-w-[140px]">
              <option>كل العلامات</option>
            </select>
          </div>
          
          <div className="flex items-center gap-4 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-64">
              <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="البحث السريع..." 
                className="w-full bg-bg1 border border-border rounded-xl pr-10 pl-4 py-2 text-sm font-semibold outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Export Toolbar */}
        <div className="px-5 py-3 border-b border-border flex justify-between items-center bg-bg3/10">
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-blue-500/30 text-xs font-bold text-blue-500 hover:bg-blue-500/10 transition-colors">
              <Printer size={14} /> طباعة
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-red/30 text-xs font-bold text-red hover:bg-red/10 transition-colors">
              <Download size={14} /> PDF
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-primary/30 text-xs font-bold text-primary hover:bg-primary/10 transition-colors">
              <Box size={14} /> Excel
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-bg3 transition-colors">
              <Copy size={14} /> نسخ
            </button>
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            عرض
            <select className="bg-bg1 border border-border rounded-lg px-2 py-1 outline-none text-foreground font-bold">
              <option>10</option>
              <option>25</option>
              <option>50</option>
            </select>
            سجلات
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-sm text-left rtl:text-right">
            <thead className="bg-bg3/50 text-muted-foreground font-bold border-b border-border text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 text-center">الصورة</th>
                <th className="px-6 py-4">SKU</th>
                <th className="px-6 py-4">الاسم</th>
                <th className="px-6 py-4">القسم</th>
                <th className="px-6 py-4">العلامة</th>
                <th className="px-6 py-4 text-center">سعر الشراء</th>
                <th className="px-6 py-4 text-center">سعر البيع</th>
                <th className="px-6 py-4 text-center">الرصيد الكلي</th>
                <th className="px-6 py-4 text-center">الحالة</th>
                <th className="px-6 py-4 text-center">العمليات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {PRODUCTS.map(product => (
                <tr key={product.id} className="hover:bg-bg3/30 transition-colors group">
                  <td className="px-6 py-4 text-center">
                    <div className="w-10 h-10 rounded-xl bg-bg1 border border-border flex items-center justify-center text-muted-foreground mx-auto group-hover:border-primary/50 transition-colors">
                      <Package size={20} strokeWidth={1.5} />
                    </div>
                  </td>
                  <td className="px-6 py-4 font-black text-foreground text-xs">{product.sku}</td>
                  <td className="px-6 py-4 max-w-[200px]">
                    <p className="font-bold text-foreground truncate" title={product.name}>{product.name}</p>
                    <div className="flex items-center gap-1 mt-1 text-[10px] text-muted-foreground font-semibold">
                      <QrCode size={10} />
                      {product.barcode}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground font-bold">{product.category}</td>
                  <td className="px-6 py-4 text-muted-foreground font-bold text-xs">{product.brand}</td>
                  <td className="px-6 py-4 font-black text-foreground text-center">{product.purchase}</td>
                  <td className="px-6 py-4 font-black text-foreground text-center">{product.sale}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-block px-2 py-1 rounded-md text-xs font-black bg-emerald-500/10 text-emerald-500">
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-black bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                        <Eye size={16} />
                      </button>
                      <button className="p-1.5 text-muted-foreground hover:text-blue-500 hover:bg-blue-500/10 rounded-lg transition-colors">
                        <Edit size={16} />
                      </button>
                      <button className="p-1.5 text-muted-foreground hover:text-red hover:bg-red/10 rounded-lg transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-border flex justify-between items-center text-xs font-bold text-muted-foreground bg-bg3/10">
          <span>عرض من 1 إلى 6 من أصل 6 سجل</span>
          <div className="flex gap-1">
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 disabled:opacity-50 transition-colors">الأول</button>
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 disabled:opacity-50 transition-colors">السابق</button>
            <button className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground shadow-md shadow-primary/20">1</button>
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors">التالي</button>
            <button className="px-3 py-1.5 rounded-lg border border-border hover:bg-bg3 transition-colors">الأخير</button>
          </div>
        </div>

      </div>
    </div>
  );
}
