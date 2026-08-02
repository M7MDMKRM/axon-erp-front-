"use client";

import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  return (
    <header className="h-16 bg-bg2 border-b border-border flex items-center justify-between px-6 sticky top-0 z-50 shadow-sm transition-colors">
      {/* Logo placeholder if needed, or just left empty to keep items on the left side of the header pushing to the right */}
      <div></div>

      {/* Center - Date Filter */}
      <div className="hidden md:flex items-center gap-2 bg-bg3 border border-border rounded-xl px-4 py-2 text-xs">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
        <span className="text-muted-foreground">من:</span>
        <span className="text-foreground font-semibold">2026-06-01</span>
        <span className="text-border mx-1">—</span>
        <span className="text-muted-foreground">إلى:</span>
        <span className="text-foreground font-semibold">2026-06-30</span>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3">
        {/* Branch selector */}
        <button className="hidden sm:flex items-center gap-2 bg-bg3 border border-border rounded-xl px-3 py-2 text-xs font-semibold text-foreground hover:border-red/40 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground"><path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z"/><path d="m3 9 2.45-4.9A2 2 0 0 1 7.24 3h9.52a2 2 0 0 1 1.8 1.1L21 9"/><path d="M12 3v6"/></svg>
          المخزن الرئيسي
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground"><path d="m6 9 6 6 6-6"/></svg>
        </button>

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Notifications */}
        <button className="relative p-2.5 rounded-xl hover:bg-bg3 text-muted-foreground hover:text-foreground transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red rounded-full border-2 border-bg2"></span>
        </button>

        {/* User Avatar */}
        <div className="flex items-center gap-3 pr-3 border-r border-border">
          <div className="hidden md:block text-right">
            <p className="text-sm font-bold leading-tight text-foreground">محمد مكرم</p>
            <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">المدير العام</p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-red text-white flex items-center justify-center font-bold text-base shadow-lg shadow-red/20">م</div>
        </div>
      </div>
    </header>
  );
}
