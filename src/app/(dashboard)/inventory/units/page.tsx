"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Ruler, CheckCircle, Search, Printer, Download, Plus,
  Edit, Trash2, Eye
} from "lucide-react";

// Mock Data
const UNITS = [
  { id: 1, name: "حبة", symbol: "pcs", status: "نشط", productsCount: 1500 },
  { id: 2, name: "لفة", symbol: "roll", status: "نشط", productsCount: 45 },
  { id: 3, name: "متر", symbol: "m", status: "نشط", productsCount: 120 },
  { id: 4, name: "كرتونة", symbol: "box", status: "نشط", productsCount: 85 },
  { id: 5, name: "طقم", symbol: "set", status: "نشط", productsCount: 30 },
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

export default function UnitsPage() {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-foreground">وحدات القياس</h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">عرض وإدارة وحدات قياس المنتجات</p>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard title="إجمالي الوحدات" value="5" icon={Ruler} color="blue" />
        <StatCard title="الوحدات النشطة" value="5" icon={CheckCircle} color="green" />
      </div>

      {/* Table Section */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">
        
        {/* Actions Toolbar */}
        <div className="p-5 border-b border-border flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-bg3/20">
          <div className="flex flex-wrap gap-3 w-full lg:w-auto">
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl font-bold shadow-md hover:bg-primary/90 hover:-translate-y-0.5 transition-all text-sm">
              <Plus size={16} strokeWidth={3} />
              إضافة وحدة قياس
            </button>
          </div>
          
          <div className="flex items-center gap-4 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-64">
              <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="البحث في الوحدات..." 
                className="w-full bg-bg1 border border-border rounded-xl pr-10 pl-4 py-2 text-sm font-semibold outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-sm text-left rtl:text-right">
            <thead className="bg-bg3/50 text-muted-foreground font-bold border-b border-border text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">اسم الوحدة</th>
                <th className="px-6 py-4">الرمز (Symbol)</th>
                <th className="px-6 py-4 text-center">عدد المنتجات</th>
                <th className="px-6 py-4 text-center">الحالة</th>
                <th className="px-6 py-4 text-center">العمليات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {UNITS.map(unit => (
                <tr key={unit.id} className="hover:bg-bg3/30 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="font-bold text-foreground">{unit.name}</p>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground font-bold">{unit.symbol}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-block px-2 py-1 rounded-md text-xs font-black bg-blue-500/10 text-blue-500">
                      {unit.productsCount}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-black bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      {unit.status}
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

      </div>
    </div>
  );
}
