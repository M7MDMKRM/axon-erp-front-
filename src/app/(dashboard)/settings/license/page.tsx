"use client";

import React, { useState } from "react";
import { ShieldCheck, ShieldAlert, CheckCircle2, DownloadCloud, LifeBuoy, Server, Globe, Key, Activity, ArrowLeftRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LicenseManagementPage() {
  const [activeTab, setActiveTab] = useState<"license" | "updates">("license");

  return (
    <div className="flex flex-col gap-6 p-6 w-full max-w-7xl mx-auto font-sans" dir="rtl">
      {/* Page Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-foreground">إدارة ترخيص وتفعيل النظام</h1>
        <p className="text-sm text-muted-foreground">
          عرض حالة الترخيص الحالي، تفعيل النسخة، التحقق من اتصال بالخادم المركزي، أو فحص وتنزيل تحديثات النظام الجديدة.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-6 border-b border-border mb-4">
        <button
          onClick={() => setActiveTab("license")}
          className={`flex items-center gap-2 pb-3 px-2 border-b-2 transition-colors ${
            activeTab === "license"
              ? "border-primary text-primary font-semibold"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <ShieldCheck className="w-5 h-5" />
          إدارة الترخيص والتفعيل
        </button>
        <button
          onClick={() => setActiveTab("updates")}
          className={`flex items-center gap-2 pb-3 px-2 border-b-2 transition-colors ${
            activeTab === "updates"
              ? "border-primary text-primary font-semibold"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <DownloadCloud className="w-5 h-5" />
          تحديثات النظام
        </button>
      </div>

      {activeTab === "license" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content (Right Side - 2 columns) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* System Activation Status */}
            <div className="bg-card rounded-xl border border-border shadow-sm p-6 relative overflow-hidden group hover:border-primary/30 transition-colors">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2 bg-green/10 text-green px-3 py-1.5 rounded-full text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  رخصة نشطة ومعتمدة
                </div>
                <div className="flex items-center gap-2 text-primary font-semibold">
                  <Activity className="w-5 h-5" />
                  حالة تنشيط النظام
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-bg2 border border-border rounded-lg p-4 flex flex-col items-center justify-center gap-2">
                  <p className="text-sm text-muted-foreground">إصدار النظام الحالي</p>
                  <p className="text-lg font-bold font-mono">v15.0.0</p>
                </div>
                <div className="bg-bg2 border border-border rounded-lg p-4 flex flex-col items-center justify-center gap-2">
                  <p className="text-sm text-muted-foreground">كود المنتج (PRODUCT ID)</p>
                  <p className="text-lg font-bold font-mono">B0BA58E5</p>
                </div>
                <div className="bg-bg2 border border-border rounded-lg p-4 flex flex-col items-center justify-center gap-2">
                  <p className="text-sm text-muted-foreground">كود التفعيل الحالي</p>
                  <p className="text-lg font-bold font-mono tracking-widest text-primary">A221 - **** - **** - DE34</p>
                </div>
                <div className="bg-bg2 border border-border rounded-lg p-4 flex flex-col items-center justify-center gap-2">
                  <p className="text-sm text-muted-foreground">العميل المرخص له</p>
                  <p className="text-lg font-bold">AbdoAhmed</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-center bg-bg2 rounded-lg p-4 border border-border gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green/10 text-green rounded-full">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">متصل بالخادم</p>
                    <p className="text-xs text-muted-foreground">تم الاتصال بخادم التفعيل بنجاح</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 text-sm">
                  <span className="text-muted-foreground">خادم التفعيل المركزي:</span>
                  <a href="https://axon-erp.com/licenses" className="text-primary hover:underline font-medium text-left" dir="ltr">
                    https://axon-erp.com/licenses
                  </a>
                  <button className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 mt-1">
                    <ArrowLeftRight className="w-3 h-3" />
                    تحديث الحالة الآن
                  </button>
                </div>
              </div>
            </div>

            {/* License Activation Procedures */}
            <div className="bg-card rounded-xl border border-border shadow-sm p-6 relative overflow-hidden group hover:border-primary/30 transition-colors">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2 text-primary font-semibold">
                  <Key className="w-5 h-5" />
                  إجراءات تفعيل الترخيص
                </div>
              </div>
              
              <div className="bg-bg2 rounded-lg p-5 border border-border border-r-4 border-r-primary">
                <p className="text-sm text-foreground leading-relaxed mb-4">
                  نسخة النظام هذه مفعلة ومرخصة بنجاح لصالح العميل المذكور أعلاه. يمكنك استلام التحديثات الدورية عبر التبويب الآخر.
                </p>
                <button className="text-primary hover:text-primary-foreground hover:bg-primary px-4 py-2 rounded-md text-sm font-medium transition-all duration-300">
                  خيارات متقدمة (نقل الترخيص لنسخة أخرى)
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar Content (Left Side - 1 column) */}
          <div className="lg:col-span-1">
            <div className="bg-[#0A1A24] rounded-xl shadow-lg p-8 relative overflow-hidden text-white h-full flex flex-col border border-primary/20">
              {/* Decorative Background Elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-primary/20 rounded-full blur-3xl -ml-20 -mb-20"></div>

              <div className="relative z-10 flex flex-col h-full gap-8">
                <div className="text-center">
                  <p className="text-primary text-sm font-semibold mb-2">البيانات للحلول البرمجية</p>
                  <h2 className="text-2xl font-bold mb-4 text-white">الدعم الفني واستلام التراخيص</h2>
                  <div className="h-1 w-16 bg-primary mx-auto rounded-full"></div>
                </div>

                <div className="text-sm text-gray-300 text-center leading-relaxed">
                  إذا كنت بحاجة إلى ترخيص تشغيل معتمد، أو تريد تجديد رخصتك الحالية، يرجى التواصل معنا:
                </div>

                <div className="flex flex-col gap-4 mt-auto">
                  <a href="https://axon-erp.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 bg-white/5 hover:bg-white/10 p-4 rounded-lg transition-colors border border-white/10">
                    <div className="bg-primary/20 p-2 rounded-md text-primary">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">الموقع الإلكتروني الرسمي</p>
                      <p className="font-semibold font-mono">axon-erp.com</p>
                    </div>
                  </a>

                  <a href="mailto:support@axon-erp.com" className="flex items-center gap-4 bg-white/5 hover:bg-white/10 p-4 rounded-lg transition-colors border border-white/10">
                    <div className="bg-primary/20 p-2 rounded-md text-primary">
                      <LifeBuoy className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">البريد الإلكتروني للدعم</p>
                      <p className="font-semibold font-mono">support@axon-erp.com</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "updates" && (
        <div className="bg-card rounded-xl border border-border shadow-sm p-12 text-center flex flex-col items-center justify-center gap-4">
          <div className="bg-primary/10 p-4 rounded-full text-primary">
            <DownloadCloud className="w-12 h-12" />
          </div>
          <h3 className="text-xl font-bold">لا توجد تحديثات جديدة</h3>
          <p className="text-muted-foreground">أنت تستخدم أحدث إصدار من النظام (v15.0.0)</p>
          <Button className="mt-4 gap-2">
            <Activity className="w-4 h-4" />
            التحقق من وجود تحديثات
          </Button>
        </div>
      )}
    </div>
  );
}
