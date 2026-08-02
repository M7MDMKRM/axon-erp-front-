"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Clock, Hash, Hexagon, PanelRightClose } from "lucide-react";
import { roleMenus } from "@/config/menus";

function NavItem({ item, pathname }: { item: any; pathname: string }) {
  const [isOpen, setIsOpen] = useState(
    item.children ? item.children.some((child: any) => pathname.startsWith(child.href)) : false
  );
  
  const isActive = item.href ? pathname === item.href : false;
  const hasActiveChild = item.children ? item.children.some((child: any) => pathname === child.href) : false;

  if (item.children) {
    return (
      <div className="space-y-1">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${
            hasActiveChild 
              ? "text-primary font-bold bg-primary/15 border border-primary/20" 
              : "text-gray-300 hover:bg-white/5 hover:text-white font-medium border border-transparent"
          }`}
        >
          <div className="flex items-center gap-3.5">
            <span className={`shrink-0 transition-transform duration-200 ${hasActiveChild ? "" : "group-hover:scale-110"}`}>
              {item.icon}
            </span>
            <span className="text-sm">{item.title}</span>
          </div>
          <ChevronDown size={16} className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
        </button>
        
        {/* Children Sub-menu */}
        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 opacity-100 mt-1" : "max-h-0 opacity-0"}`}>
          <div className="flex flex-col gap-1 pr-11 pl-4 border-r border-white/10 ml-6 mr-6">
            {item.children.map((child: any) => {
              const isChildActive = pathname === child.href;
              return (
                <Link
                  key={child.href}
                  href={child.href}
                  className={`py-2 px-3 rounded-lg text-sm transition-colors relative ${
                    isChildActive
                      ? "text-primary font-bold bg-primary/15"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {isChildActive && <span className="absolute -right-[1.4rem] top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_8px_rgba(194,16,42,0.8)]" />}
                  {child.title}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Regular link without children
  return (
    <Link
      href={item.href}
      className={`flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200 group ${
        item.highlight
          ? isActive
            ? "bg-amber-500 text-white font-bold shadow-lg shadow-amber-500/20 border border-amber-500"
            : "bg-amber-500/10 text-amber-500 hover:bg-amber-500 hover:text-white font-bold border border-amber-500/20 hover:border-amber-500 hover:shadow-lg hover:shadow-amber-500/20"
          : isActive
          ? "bg-primary/15 text-primary font-bold border border-primary/20"
          : "text-gray-300 hover:bg-white/5 hover:text-white font-medium border border-transparent"
      }`}
    >
      <span className={`shrink-0 transition-transform duration-200 ${item.highlight ? "group-hover:scale-110" : ""}`}>
        {item.icon}
      </span>
      <span className="text-sm">{item.title}</span>
      {isActive && !item.highlight && (
        <span className="mr-auto w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_8px_rgba(194,16,42,0.8)]" />
      )}
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const [time, setTime] = useState<string>("");
  const [user, setUser] = useState<{name: string, role: string} | null>(null);
  
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);

    // Get user from local storage
    const storedUser = localStorage.getItem("axon_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse user from local storage");
      }
    }

    return () => clearInterval(timer);
  }, []);

  const userRole = user?.role || "ADMIN";
  const menuGroups = roleMenus[userRole as keyof typeof roleMenus] || [];

  return (
    <aside dir="rtl" className="w-[280px] bg-gradient-to-br from-[#0a0a0a] via-[#151515] to-[#2a080c] border-l border-white/5 h-screen flex flex-col sticky top-0 shrink-0 z-50 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-white/10 [&::-webkit-scrollbar-track]:bg-transparent hover:[&::-webkit-scrollbar-thumb]:bg-white/20 overflow-y-auto">
      
      {/* Branding Header */}
      <div className="p-5 border-b border-white/5 bg-black/20 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#0a0a0a] border border-primary/30 shadow-lg shadow-primary/20 shrink-0 p-1">
            <img src="/axon-mark.png" alt="Axon Mark" className="w-full h-full object-contain" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight leading-none">
              <span className="text-primary">AXON</span> ERP
            </h2>
            <p className="text-[10px] text-gray-400 leading-none mt-1 font-medium">لوحة التحكم الإدارية</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 mt-4">
          <div className="flex-1 flex items-center justify-center gap-1.5 bg-primary/10 border border-primary/20 rounded-xl py-2 px-2" dir="ltr">
            <Hash size={12} className="text-primary" />
            <span className="text-[10px] font-black text-primary">إصدار v1.0.0</span>
          </div>
          <div className="flex-1 flex items-center justify-center gap-1.5 bg-white/5 border border-white/10 rounded-xl py-2 px-2" dir="ltr">
            <Clock size={12} className="text-gray-400" />
            <span className="text-[10px] font-mono font-bold text-gray-300 min-w-[65px] text-center">
              {time || "00:00:00"}
            </span>
          </div>
        </div>
      </div>

      {/* Collapse Menu Button */}
      <div className="px-4 pt-4">
        <button className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/5 rounded-xl py-2.5 transition-colors text-sm font-bold">
          <span>طي القائمة</span>
          <PanelRightClose size={16} />
        </button>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-8">
        {menuGroups.map((group, groupIdx) => (
          <div key={groupIdx} className="space-y-2">
            {group.headline && (
              <h4 className="px-4 text-[11px] font-black text-gray-500 uppercase tracking-wider mb-3">
                {group.headline}
              </h4>
            )}
            <div className="space-y-1.5">
              {group.items.map((item: any, itemIdx: number) => (
                <NavItem key={itemIdx} item={item} pathname={pathname} />
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5 mt-auto bg-black/20 backdrop-blur-sm">
        <div className="bg-white/5 rounded-xl p-3 flex items-center gap-3 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer">
          <div className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center font-bold text-lg shrink-0 shadow-sm shadow-primary/20">
            {user?.name?.charAt(0) || "م"}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-bold text-gray-100 truncate">{user?.name || "محمد مكرم"}</p>
            <p className="text-[11px] text-gray-400 truncate">{user?.role || "المدير العام"}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
