"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";

// ── Types ────────────────────────────────────────────────────────────────────
export interface Category {
  id: number;
  name: string;
  color: string;
  icon: string;
  productCount: number;
  isActive: boolean;
}

export interface Brand {
  id: number;
  name: string;
  logoUrl?: string;
  productCount: number;
  isActive: boolean;
}

export interface Unit {
  id: number;
  name: string;
  symbol: string;
  productCount: number;
  isActive: boolean;
}

export interface Product {
  id: number;
  barcode?: string;
  name: string;
  description?: string;
  imageUrl?: string;
  category?: { id: number; name: string; color: string; icon: string };
  brand?: { id: number; name: string };
  unit?: { id: number; name: string; symbol: string };
  categoryId?: number;
  brandId?: number;
  unitId?: number;
  costPrice: number;
  salePrice: number;
  stockQuantity: number;
  minQuantity: number;
  isActive: boolean;
  isLowStock: boolean;
  createdAt: string;
}

// ── Initial seed data ─────────────────────────────────────────────────────────
const SEED_CATEGORIES: Category[] = [
  { id: 1, name: "إلكترونيات",       color: "#6366F1", icon: "💻", productCount: 5, isActive: true },
  { id: 2, name: "ملابس",            color: "#F59E0B", icon: "👕", productCount: 1, isActive: true },
  { id: 3, name: "أغذية ومشروبات",  color: "#10B981", icon: "🥤", productCount: 1, isActive: true },
  { id: 4, name: "أدوات مكتبية",    color: "#C2102A", icon: "📎", productCount: 1, isActive: true },
];

const SEED_BRANDS: Brand[] = [
  { id: 1, name: "HP",          productCount: 1, isActive: true },
  { id: 2, name: "Logitech",    productCount: 1, isActive: true },
  { id: 3, name: "بدون ماركة", productCount: 2, isActive: true },
  { id: 4, name: "Samsung",     productCount: 1, isActive: true },
  { id: 5, name: "Sony",        productCount: 1, isActive: true },
  { id: 6, name: "Zara",        productCount: 1, isActive: true },
  { id: 7, name: "Nescafé",     productCount: 1, isActive: true },
];

const SEED_UNITS: Unit[] = [
  { id: 1, name: "قطعة",     symbol: "pcs", productCount: 6, isActive: true },
  { id: 2, name: "كيلوجرام", symbol: "kg",  productCount: 1, isActive: true },
  { id: 3, name: "لتر",      symbol: "L",   productCount: 0, isActive: true },
  { id: 4, name: "متر",      symbol: "m",   productCount: 0, isActive: true },
  { id: 5, name: "علبة",     symbol: "box", productCount: 0, isActive: true },
];

const SEED_PRODUCTS: Product[] = [
  { id: 1, barcode: "6221234567890", name: "لابتوب HP EliteBook 840",   imageUrl: "", description: "لابتوب احترافي للأعمال", category: { id: 1, name: "إلكترونيات", color: "#6366F1", icon: "💻" }, brand: { id: 1, name: "HP" },       unit: { id: 1, name: "قطعة", symbol: "pcs" }, categoryId: 1, brandId: 1, unitId: 1, costPrice: 18500, salePrice: 22000, stockQuantity: 3,  minQuantity: 10, isActive: true, isLowStock: true,  createdAt: "2024-06-01" },
  { id: 2, barcode: "6229876543210", name: "ماوس لاسلكي Logitech MX3",  imageUrl: "", description: "",                       category: { id: 1, name: "إلكترونيات", color: "#6366F1", icon: "💻" }, brand: { id: 2, name: "Logitech" }, unit: { id: 1, name: "قطعة", symbol: "pcs" }, categoryId: 1, brandId: 2, unitId: 1, costPrice: 450,   salePrice: 750,   stockQuantity: 12, minQuantity: 15, isActive: true, isLowStock: true,  createdAt: "2024-06-02" },
  { id: 3, barcode: "6220000000001", name: "كابل HDMI 2m",              imageUrl: "", description: "",                       category: { id: 1, name: "إلكترونيات", color: "#6366F1", icon: "💻" }, brand: { id: 3, name: "بدون ماركة" }, unit: { id: 1, name: "قطعة", symbol: "pcs" }, categoryId: 1, brandId: 3, unitId: 1, costPrice: 35,    salePrice: 75,    stockQuantity: 7,  minQuantity: 20, isActive: true, isLowStock: true,  createdAt: "2024-06-03" },
  { id: 4, barcode: "6221111111111", name: "قرص SSD Samsung 1TB",       imageUrl: "", description: "",                       category: { id: 1, name: "إلكترونيات", color: "#6366F1", icon: "💻" }, brand: { id: 4, name: "Samsung" },  unit: { id: 1, name: "قطعة", symbol: "pcs" }, categoryId: 1, brandId: 4, unitId: 1, costPrice: 1200,  salePrice: 1600,  stockQuantity: 2,  minQuantity: 8,  isActive: true, isLowStock: true,  createdAt: "2024-06-04" },
  { id: 5, barcode: "6222222222222", name: "سماعات Sony WH-1000XM5",    imageUrl: "", description: "",                       category: { id: 1, name: "إلكترونيات", color: "#6366F1", icon: "💻" }, brand: { id: 5, name: "Sony" },     unit: { id: 1, name: "قطعة", symbol: "pcs" }, categoryId: 1, brandId: 5, unitId: 1, costPrice: 4200,  salePrice: 5800,  stockQuantity: 5,  minQuantity: 12, isActive: true, isLowStock: true,  createdAt: "2024-06-05" },
  { id: 6, barcode: "6223333333333", name: "تيشيرت كوتون أبيض L",       imageUrl: "", description: "",                       category: { id: 2, name: "ملابس",      color: "#F59E0B", icon: "👕" }, brand: { id: 6, name: "Zara" },     unit: { id: 1, name: "قطعة", symbol: "pcs" }, categoryId: 2, brandId: 6, unitId: 1, costPrice: 80,    salePrice: 180,   stockQuantity: 45, minQuantity: 10, isActive: true, isLowStock: false, createdAt: "2024-06-06" },
  { id: 7, barcode: "6224444444444", name: "قهوة عربية مطحونة 500جم",   imageUrl: "", description: "",                       category: { id: 3, name: "أغذية ومشروبات", color: "#10B981", icon: "🥤" }, brand: { id: 7, name: "Nescafé" }, unit: { id: 2, name: "كيلوجرام", symbol: "kg" }, categoryId: 3, brandId: 7, unitId: 2, costPrice: 120,   salePrice: 220,   stockQuantity: 28, minQuantity: 5,  isActive: true, isLowStock: false, createdAt: "2024-06-07" },
  { id: 8, barcode: "6225555555555", name: "دفتر A4 سلك 200 ورقة",      imageUrl: "", description: "",                       category: { id: 4, name: "أدوات مكتبية", color: "#C2102A", icon: "📎" }, brand: { id: 3, name: "بدون ماركة" }, unit: { id: 1, name: "قطعة", symbol: "pcs" }, categoryId: 4, brandId: 3, unitId: 1, costPrice: 15,    salePrice: 35,    stockQuantity: 80, minQuantity: 20, isActive: true, isLowStock: false, createdAt: "2024-06-08" },
];

// ── Context type ──────────────────────────────────────────────────────────────
interface InventoryContextType {
  products:   Product[];
  categories: Category[];
  brands:     Brand[];
  units:      Unit[];

  addProduct:    (p: Omit<Product, "id" | "isLowStock" | "createdAt" | "category" | "brand" | "unit">) => Product;
  updateProduct: (id: number, p: Partial<Omit<Product, "id">>) => void;
  deleteProduct: (id: number) => void;

  addCategory:    (c: Omit<Category, "id" | "productCount">) => Category;
  addBrand:       (b: Omit<Brand, "id" | "productCount">) => Brand;
  addUnit:        (u: Omit<Unit, "id" | "productCount">) => Unit;
}

// ── Context ──────────────────────────────────────────────────────────────────
const InventoryContext = createContext<InventoryContextType | null>(null);

export function useInventory() {
  const ctx = useContext(InventoryContext);
  if (!ctx) throw new Error("useInventory must be used inside InventoryProvider");
  return ctx;
}

// ── Provider ──────────────────────────────────────────────────────────────────
export function InventoryProvider({ children }: { children: ReactNode }) {
  const [products,   setProducts]   = useState<Product[]>(SEED_PRODUCTS);
  const [categories, setCategories] = useState<Category[]>(SEED_CATEGORIES);
  const [brands,     setBrands]     = useState<Brand[]>(SEED_BRANDS);
  const [units,      setUnits]      = useState<Unit[]>(SEED_UNITS);

  // ── id generator ─────────────────────────────────────────────────────────
  const nextId = (arr: { id: number }[]) =>
    arr.length > 0 ? Math.max(...arr.map(x => x.id)) + 1 : 1;

  // ── Products ──────────────────────────────────────────────────────────────
  const addProduct = useCallback((data: Omit<Product, "id" | "isLowStock" | "createdAt" | "category" | "brand" | "unit">): Product => {
    let category: Product["category"] | undefined;
    let brand:    Product["brand"]    | undefined;
    let unit:     Product["unit"]     | undefined;

    setCategories(prev => {
      const cat = prev.find(c => c.id === data.categoryId);
      if (cat) {
        category = { id: cat.id, name: cat.name, color: cat.color, icon: cat.icon };
        return prev.map(c => c.id === cat.id ? { ...c, productCount: c.productCount + 1 } : c);
      }
      return prev;
    });
    setBrands(prev => {
      const br = prev.find(b => b.id === data.brandId);
      if (br) {
        brand = { id: br.id, name: br.name };
        return prev.map(b => b.id === br.id ? { ...b, productCount: b.productCount + 1 } : b);
      }
      return prev;
    });
    setUnits(prev => {
      const un = prev.find(u => u.id === data.unitId);
      if (un) {
        unit = { id: un.id, name: un.name, symbol: un.symbol };
        return prev.map(u => u.id === un.id ? { ...u, productCount: u.productCount + 1 } : u);
      }
      return prev;
    });

    const newProduct: Product = {
      ...data,
      id: 0, // placeholder
      category,
      brand,
      unit,
      isLowStock: data.stockQuantity <= data.minQuantity && data.minQuantity > 0,
      createdAt: new Date().toISOString().split("T")[0],
    };

    let finalId = 0;
    setProducts(prev => {
      finalId = nextId(prev);
      const p = { ...newProduct, id: finalId };
      return [p, ...prev];
    });

    return { ...newProduct, id: finalId };
  }, []);

  const updateProduct = useCallback((id: number, data: Partial<Omit<Product, "id">>) => {
    setProducts(prev => prev.map(p => {
      if (p.id !== id) return p;
      const updated = { ...p, ...data };

      // Resolve relations if FK changed
      if (data.categoryId !== undefined) {
        const cat = categories.find(c => c.id === data.categoryId);
        updated.category = cat ? { id: cat.id, name: cat.name, color: cat.color, icon: cat.icon } : undefined;
      }
      if (data.brandId !== undefined) {
        const br = brands.find(b => b.id === data.brandId);
        updated.brand = br ? { id: br.id, name: br.name } : undefined;
      }
      if (data.unitId !== undefined) {
        const un = units.find(u => u.id === data.unitId);
        updated.unit = un ? { id: un.id, name: un.name, symbol: un.symbol } : undefined;
      }
      updated.isLowStock = updated.stockQuantity <= updated.minQuantity && updated.minQuantity > 0;
      return updated;
    }));
  }, [categories, brands, units]);

  const deleteProduct = useCallback((id: number) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, isActive: false } : p));
  }, []);

  // ── Lookups ───────────────────────────────────────────────────────────────
  const addCategory = useCallback((data: Omit<Category, "id" | "productCount">): Category => {
    const cat: Category = { ...data, id: 0, productCount: 0 };
    let final!: Category;
    setCategories(prev => {
      final = { ...cat, id: nextId(prev) };
      return [...prev, final];
    });
    return final;
  }, []);

  const addBrand = useCallback((data: Omit<Brand, "id" | "productCount">): Brand => {
    const br: Brand = { ...data, id: 0, productCount: 0 };
    let final!: Brand;
    setBrands(prev => {
      final = { ...br, id: nextId(prev) };
      return [...prev, final];
    });
    return final;
  }, []);

  const addUnit = useCallback((data: Omit<Unit, "id" | "productCount">): Unit => {
    const un: Unit = { ...data, id: 0, productCount: 0 };
    let final!: Unit;
    setUnits(prev => {
      final = { ...un, id: nextId(prev) };
      return [...prev, final];
    });
    return final;
  }, []);

  return (
    <InventoryContext.Provider value={{
      products, categories, brands, units,
      addProduct, updateProduct, deleteProduct,
      addCategory, addBrand, addUnit,
    }}>
      {children}
    </InventoryContext.Provider>
  );
}
