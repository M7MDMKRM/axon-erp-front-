"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import api from "@/lib/api";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect") || "/dashboard";

  const [email, setEmail] = useState("admin@store.com");
  const [password, setPassword] = useState("Admin@123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Mock users for demo/development (when backend is unavailable)
  const MOCK_USERS: Record<string, { role: string; name: string }> = {
    "admin@store.com":       { role: "ADMIN",       name: "المدير العام" },
    "manager@store.com":     { role: "MANAGER",     name: "مدير النظام" },
    "accountant@store.com":  { role: "ACCOUNTANT",  name: "المحاسب المالي" },
    "cashier@store.com":     { role: "CASHIER",     name: "كاشير POS" },
    "storekeeper@store.com": { role: "STOREKEEPER", name: "أمين المخزن" },
    "hr@store.com":          { role: "HR",          name: "الموارد البشرية" },
    "salesman@store.com":    { role: "SALESMAN",    name: "مندوب المبيعات" },
    "technician@store.com":  { role: "TECHNICIAN",  name: "فني الصيانة" },
    "viewer@store.com":      { role: "VIEWER",      name: "مراجع الحسابات" },
    "crm@store.com":         { role: "CRM",         name: "أخصائي CRM" },
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Check mock users first (for demo/dev without backend)
    const mockUser = MOCK_USERS[email];
    if (mockUser && password === "Admin@123") {
      const fakeUser = { id: 1, name: mockUser.name, email, role: mockUser.role };
      localStorage.setItem("axon_token", "mock-token-" + mockUser.role);
      localStorage.setItem("axon_user", JSON.stringify(fakeUser));
      setLoading(false);
      router.push("/dashboard");
      return;
    }

    try {
      const response = await api.post("/api/auth/login", { email, password });
      const data = response.data;

      if (data.token && data.user) {
        localStorage.setItem("axon_token", data.token);
        localStorage.setItem("axon_user", JSON.stringify(data.user));
        router.push("/dashboard");
      } else {
        setError("استجابة غير صحيحة من الخادم");
      }
    } catch (err: any) {
      setError("فشل تسجيل الدخول. تأكد من البيانات.");
    } finally {
      setLoading(false);
    }
  };

  const setRole = (roleEmail: string) => {
    setEmail(roleEmail);
    setPassword("Admin@123");
  };


  return (
    <div className={`min-h-screen flex items-center justify-center p-6 transition-colors duration-300 relative ${isDarkMode ? "bg-[#000000]" : "bg-[#f4f7f9]"}`} dir="rtl">
      
      {/* Theme Toggle Button */}
      <button 
        type="button"
        onClick={() => setIsDarkMode(!isDarkMode)}
        className={`absolute top-8 left-8 w-11 h-11 rounded-full flex items-center justify-center transition-all group z-50 ${isDarkMode ? "bg-[#111] border border-[#222] text-indigo-400 hover:bg-[#1a1a1a] hover:border-gray-700" : "bg-white border border-gray-200 text-yellow-500 hover:bg-gray-50 hover:border-gray-300 shadow-sm"}`}
      >
        {isDarkMode ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform">
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2"></path>
            <path d="M12 20v2"></path>
            <path d="m4.93 4.93 1.41 1.41"></path>
            <path d="m17.66 17.66 1.41 1.41"></path>
            <path d="M2 12h2"></path>
            <path d="M20 12h2"></path>
            <path d="m6.34 17.66-1.41 1.41"></path>
            <path d="m19.07 4.93-1.41 1.41"></path>
          </svg>
        )}
      </button>

      <div className={`w-full max-w-[1100px] min-h-[650px] flex flex-col md:flex-row rounded-2xl overflow-hidden shadow-2xl transition-colors duration-300 ${isDarkMode ? "bg-[#111] border border-[#222]" : "bg-white border border-gray-100"}`}>
        
        {/* Right Side (Branding - ALWAYS DARK) */}
        <div className="w-full md:w-[45%] bg-[#0a0a0a] text-white p-12 flex flex-col relative overflow-hidden border-l border-[#222]">
          
          {/* Subtle red glow in the background */}
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-red-600/10 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="flex items-center justify-start gap-3 mb-16 relative z-10">
            <div className="w-10 h-10 bg-red-600/10 rounded-xl flex items-center justify-center border border-red-900/30 shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500">
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
            </div>
            <div className="text-right">
              <div className="font-bold text-xl tracking-wide flex gap-1 justify-end" dir="ltr">
                <span className="text-red-600">ERP</span>
                <span className="text-white">AXON</span>
              </div>
              <div className="text-[10px] text-gray-400 mt-0.5">للتوريدات والمخازن</div>
            </div>
          </div>

          <div className="text-right z-10 mt-4 relative">
            <h2 className="text-3xl font-bold mb-4 leading-tight text-white">إدارة أعمالك باحترافية</h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-12">
              نظام سحابي ذكي لإدارة مخازنك، تتبع بضائعك، طباعة الباركود، وتحرير المبيعات والمشتريات بسرعة فائقة.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-5 justify-start">
                <div className="w-11 h-11 rounded-xl bg-[#111] border border-gray-800 flex items-center justify-center shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-red-500">
                    <rect width="7" height="7" x="3" y="3" rx="1"></rect>
                    <rect width="7" height="7" x="14" y="3" rx="1"></rect>
                    <rect width="7" height="7" x="14" y="14" rx="1"></rect>
                    <rect width="7" height="7" x="3" y="14" rx="1"></rect>
                  </svg>
                </div>
                <span className="font-bold text-[15px] text-gray-200">إدارة الفروع والمستودعات</span>
              </div>
              <div className="flex items-center gap-5 justify-start">
                <div className="w-11 h-11 rounded-xl bg-[#111] border border-gray-800 flex items-center justify-center shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-red-500">
                    <path d="M3 7V5a2 2 0 0 1 2-2h2"></path>
                    <path d="M17 3h2a2 2 0 0 1 2 2v2"></path>
                    <path d="M21 17v2a2 2 0 0 1-2 2h-2"></path>
                    <path d="M7 21H5a2 2 0 0 1-2-2v-2"></path>
                    <path d="M7 12h10"></path>
                  </svg>
                </div>
                <span className="font-bold text-[15px] text-gray-200">ملصقات الباركود و QR مخصصة</span>
              </div>
              <div className="flex items-center gap-5 justify-start">
                <div className="w-11 h-11 rounded-xl bg-[#111] border border-gray-800 flex items-center justify-center shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-red-500">
                    <path d="M12 20V10"></path>
                    <path d="M18 20V4"></path>
                    <path d="M6 20v-4"></path>
                  </svg>
                </div>
                <span className="font-bold text-[15px] text-gray-200">تقارير وتحليلات متطورة</span>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-16 flex justify-between items-center text-[10px] text-gray-600 font-medium relative z-10">
            <span>© 2026 حلول Axon</span>
            <span>إصدار 1.0</span>
          </div>
        </div>

        {/* Left Side (Form) */}
        <div className={`w-full md:w-[55%] p-10 flex flex-col items-center justify-center transition-colors duration-300 ${isDarkMode ? "bg-[#141414]" : "bg-white"}`}>
          <div className="w-full max-w-[420px]">
            <div className="text-center mb-10">
              <h1 className={`text-[28px] font-bold mb-2 tracking-tight ${isDarkMode ? "text-white" : "text-gray-900"}`}>أهلاً بك مجدداً!</h1>
              <p className={`text-[13px] ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>الرجاء إدخال بيانات حسابك للوصول إلى النظام</p>
            </div>
            
            {error && (
              <div className={`p-3 rounded-lg text-sm text-center mb-6 font-bold border ${isDarkMode ? "bg-red-900/30 text-red-400 border-red-900/50" : "bg-red-50 text-red-500 border-red-100"}`}>
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2 text-right">
                <label className={`text-xs font-bold px-1 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>البريد الإلكتروني</label>
                <div className="relative">
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="name@example.com"
                    className={`w-full rounded-xl py-3 pl-4 pr-11 text-sm text-right focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all ${isDarkMode ? "border-transparent bg-[#1e1e1e] text-white placeholder:text-gray-600" : "border-gray-200 bg-white border text-gray-900 placeholder:text-gray-400"}`}
                    dir="ltr" 
                  />
                  <div className={`absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none ${isDarkMode ? "text-gray-500" : "text-gray-400"}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                    </svg>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-right">
                <label className={`text-xs font-bold px-1 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>كلمة المرور</label>
                <div className="relative">
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className={`w-full rounded-xl py-3 pl-4 pr-11 text-sm text-right focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all tracking-widest placeholder:tracking-normal ${isDarkMode ? "border-transparent bg-[#1e1e1e] text-white placeholder:text-gray-600" : "border-gray-200 bg-white border text-gray-900 placeholder:text-gray-400"}`}
                    dir="ltr" 
                  />
                  <div className={`absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none ${isDarkMode ? "text-gray-500" : "text-gray-400"}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-start pt-1 px-1 flex-row-reverse mb-2">
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="rememberMe" className={`w-4 h-4 text-red-600 rounded focus:ring-red-600 accent-red-600 cursor-pointer ${isDarkMode ? "border-gray-600 bg-[#1e1e1e]" : "border-gray-300 bg-white"}`} />
                  <label htmlFor="rememberMe" className={`text-xs font-medium cursor-pointer ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>تذكرني على هذا الجهاز</label>
                </div>
              </div>

              <button 
                type="button" 
                onClick={handleLogin}
                disabled={loading}
                className="w-full bg-[#e7293a] hover:bg-[#c91f30] text-white rounded-xl py-3.5 text-[15px] font-bold shadow-lg shadow-red-900/20 transition-all mt-4 flex items-center justify-center gap-2 group disabled:opacity-50"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-90">
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                  <polyline points="10 17 15 12 10 7"></polyline>
                  <line x1="15" y1="12" x2="3" y2="12"></line>
                </svg>
                <span>{loading ? "جاري الدخول..." : "دخول النظام"}</span>
              </button>
            </form>

            <div className={`mt-10 pt-8 border-t ${isDarkMode ? "border-[#2a2a2a]" : "border-gray-100"}`}>
              <div className="flex items-center justify-center gap-2 mb-6">
                <span className={`${isDarkMode ? "text-gray-500" : "text-gray-400"}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
                </span>
                <span className={`text-[11px] font-bold ${isDarkMode ? "text-gray-400" : "text-gray-700"}`}>تجربة سريعة للنظام بأدوار مختلفة:</span>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  { name: "المدير العام", email: "admin@store.com" },
                  { name: "مدير النظام", email: "manager@store.com" },
                  { name: "المحاسب المالي", email: "accountant@store.com" },
                  { name: "كاشير POS", email: "cashier@store.com" },
                  { name: "أمين المخزن", email: "storekeeper@store.com" },
                  { name: "الموارد البشرية", email: "hr@store.com" },
                  { name: "مندوب المبيعات", email: "salesman@store.com" },
                  { name: "في الصيانة", email: "technician@store.com" },
                  { name: "مراجع الحسابات", email: "viewer@store.com" },
                  { name: "أخصائي CRM", email: "crm@store.com" },
                ].map((role, idx) => (
                  <div 
                    key={idx}
                    onClick={() => setRole(role.email)}
                    className={`border rounded-xl py-2 px-4 text-center cursor-pointer transition-all group min-w-[100px] ${isDarkMode ? "border-[#2a2a2a] bg-[#1a1a1a] hover:border-red-600/50 hover:bg-red-900/10" : "border-gray-200 bg-white hover:border-red-600/50 hover:bg-red-50"}`}
                  >
                    <div className={`font-bold text-[11px] mb-1 ${isDarkMode ? "text-gray-200 group-hover:text-red-500" : "text-gray-800 group-hover:text-red-600"}`}>
                      {role.name}
                    </div>
                    <div className={`text-[9px] ${isDarkMode ? "text-gray-500" : "text-gray-500"}`}>
                      {role.email}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
