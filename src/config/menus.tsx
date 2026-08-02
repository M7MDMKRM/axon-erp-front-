import React from "react";
import { 
  LayoutDashboard, 
  ClipboardList, 
  Bell, 
  MonitorSmartphone, 
  ShoppingCart, 
  Truck, 
  Warehouse, 
  Package, 
  QrCode, 
  Wrench, 
  BookOpen, 
  Briefcase, 
  Users, 
  TrendingUp, 
  Settings2, 
  Lock, 
  Settings 
} from "lucide-react";

export const adminMenu = [
  {
    headline: "الرئيسية والتحليلات",
    items: [
      { title: "لوحة التحكم", href: "/dashboard", icon: <LayoutDashboard size={20} /> },
      { title: "تقارير النظام", href: "/reports", icon: <ClipboardList size={20} /> },
      { title: "سجل التنبيهات", href: "/alerts", icon: <Bell size={20} /> },
    ]
  },
  {
    headline: "العمليات التجارية والبيع",
    items: [
      {
        title: "نقطة البيع (POS)",
        icon: <MonitorSmartphone size={20} />,
        highlight: true,
        children: [
          { title: "شاشة البيع السريعة", href: "/pos" },
          { title: "إدارة وتقارير الورديات", href: "/pos/shifts" },
        ]
      },
      {
        title: "المبيعات والعملاء",
        icon: <ShoppingCart size={20} />,
        children: [
          { title: "العملاء", href: "/sales/customers" },
          { title: "فواتير البيع", href: "/sales/invoices" },
          { title: "عروض الأسعار", href: "/sales/quotes" },
          { title: "مرتجع المبيعات", href: "/sales/returns" },
        ]
      },
      {
        title: "المشتريات والموردين",
        icon: <Truck size={20} />,
        children: [
          { title: "الموردون", href: "/purchases/suppliers" },
          { title: "فواتير الشراء", href: "/purchases/invoices" },
          { title: "مرتجع المشتريات", href: "/purchases/returns" },
        ]
      },
    ]
  },
  {
    headline: "المخازن ودليل المنتجات",
    items: [
      {
        title: "المخزون والمستودعات",
        icon: <Warehouse size={20} />,
        children: [
          { title: "المستودعات", href: "/inventory/warehouses" },
          { title: "رصيد المخزون", href: "/inventory/stock" },
          { title: "تحويل المخزون", href: "/inventory/transfers" },
          { title: "التوالف ومفقودات البضائع", href: "/inventory/damages" },
        ]
      },
      {
        title: "دليل الأصناف والمنتجات",
        icon: <Package size={20} />,
        children: [
          { title: "الأصناف", href: "/inventory/products" },
          { title: "الأقسام", href: "/inventory/categories" },
          { title: "العلامات التجارية", href: "/inventory/brands" },
          { title: "وحدات القياس", href: "/inventory/units" },
        ]
      },
      {
        title: "ملصقات الباركود والـ QR",
        href: "/inventory/barcodes",
        icon: <QrCode size={20} />,
      },
    ]
  },
  {
    headline: "الصيانة والخدمات",
    items: [
      {
        title: "قسم الخدمة والصيانة",
        icon: <Wrench size={20} />,
        children: [
          { title: "أعمال وتذاكر الصيانة", href: "/maintenance/tickets" },
          { title: "فنيو الصيانة", href: "/maintenance/technicians" },
          { title: "تصنيفات وقوائم التحقق", href: "/maintenance/checklists" },
        ]
      },
    ]
  },
  {
    headline: "المالية والحسابات العامة",
    items: [
      {
        title: "الحسابات العامة",
        icon: <BookOpen size={20} />,
        children: [
          { title: "لوحة تحكم الحسابات", href: "/accounting/dashboard" },
          { title: "شجرة الحسابات", href: "/accounting/chart" },
          { title: "ميزان المراجعة", href: "/accounting/trial-balance" },
          { title: "الأرباح والخسائر", href: "/accounting/pl" },
          { title: "دليل المصروفات", href: "/accounting/expenses" },
          { title: "المدفوعات والمقبوضات", href: "/accounting/payments" },
        ]
      },
      {
        title: "نظام الشركاء وحقوق الملكية",
        href: "/accounting/partners",
        icon: <Briefcase size={20} />,
      },
    ]
  },
  {
    headline: "الموارد البشرية والتحول",
    items: [
      {
        title: "إدارة الموارد البشرية (HRM)",
        icon: <Users size={20} />,
        children: [
          { title: "لوحة تحكم الـ HR", href: "/hr/dashboard" },
          { title: "قائمة ملفات الموظفين", href: "/hr/employees" },
          { title: "سجل الحضور والغياب اليومي", href: "/hr/attendance" },
          { title: "طلبات الإجازات", href: "/hr/leaves" },
          { title: "مسيرات الرواتب الشهرية", href: "/hr/payroll" },
          { title: "جدول المتقدمين الحاليين", href: "/hr/candidates" },
          { title: "شواغر الوظائف المتاحة", href: "/hr/jobs" },
          { title: "مركز التقارير الشاملة", href: "/hr/reports" },
        ]
      },
      {
        title: "مكتب التحول الرقمي",
        icon: <TrendingUp size={20} />,
        children: [
          { title: "مبادرات التحول", href: "/digital/initiatives" },
          { title: "تقييم المهارات الرقمية", href: "/digital/skills" },
        ]
      },
      {
        title: "إعدادات الموارد البشرية",
        icon: <Settings2 size={20} />,
        children: [
          { title: "الشركات والفروع", href: "/hr/settings/branches" },
          { title: "فترات العمل (Shifts)", href: "/hr/settings/shifts" },
          { title: "الإدارات والأقسام", href: "/hr/settings/departments" },
          { title: "المسميات الوظيفية والتعيينات", href: "/hr/settings/titles" },
          { title: "أنواع الإجازات الرسمية", href: "/hr/settings/leave-types" },
          { title: "إدارة العطلات الرسمية", href: "/hr/settings/holidays" },
        ]
      },
    ]
  },
  {
    headline: "إعدادات النظام والأمان",
    items: [
      {
        title: "المستخدمين والصلاحيات",
        icon: <Lock size={20} />,
        children: [
          { title: "المستخدمون", href: "/settings/users" },
          { title: "الأدوار والصلاحيات", href: "/settings/roles" },
        ]
      },
      {
        title: "إعدادات النظام",
        icon: <Settings size={20} />,
        children: [
          { title: "الإعدادات العامة", href: "/settings/general" },
          { title: "إدارة الترخيص والتفعيل", href: "/settings/license" },
        ]
      },
    ]
  },
];

export const managerMenu = [
  {
    headline: "الرئيسية والتحليلات",
    items: [
      { title: "لوحة التحكم", href: "/dashboard", icon: <LayoutDashboard size={20} /> },
      { title: "تقارير النظام", href: "/reports", icon: <ClipboardList size={20} /> },
      { title: "سجل التنبيهات", href: "/alerts", icon: <Bell size={20} /> },
    ]
  },
  {
    headline: "العمليات التجارية والبيع",
    items: [
      {
        title: "نقطة البيع (POS)",
        icon: <MonitorSmartphone size={20} />,
        highlight: true,
        children: [
          { title: "شاشة البيع السريعة", href: "/pos" },
          { title: "إدارة وتقارير الورديات", href: "/pos/shifts" },
        ]
      },
      {
        title: "المبيعات والعملاء",
        icon: <ShoppingCart size={20} />,
        children: [
          { title: "العملاء", href: "/sales/customers" },
          { title: "فواتير البيع", href: "/sales/invoices" },
          { title: "عروض الأسعار", href: "/sales/quotes" },
          { title: "مرتجع المبيعات", href: "/sales/returns" },
        ]
      },
      {
        title: "المشتريات والموردين",
        icon: <Truck size={20} />,
        children: [
          { title: "الموردون", href: "/purchases/suppliers" },
          { title: "فواتير الشراء", href: "/purchases/invoices" },
          { title: "مرتجع المشتريات", href: "/purchases/returns" },
        ]
      },
    ]
  },
  {
    headline: "المخازن ودليل المنتجات",
    items: [
      {
        title: "المخزون والمستودعات",
        icon: <Warehouse size={20} />,
        children: [
          { title: "المستودعات", href: "/inventory/warehouses" },
          { title: "رصيد المخزون", href: "/inventory/stock" },
          { title: "تحويل المخزون", href: "/inventory/transfers" },
          { title: "التوالف ومفقودات البضائع", href: "/inventory/damages" },
        ]
      },
      {
        title: "دليل الأصناف والمنتجات",
        icon: <Package size={20} />,
        children: [
          { title: "الأصناف", href: "/inventory/products" },
          { title: "الأقسام", href: "/inventory/categories" },
          { title: "العلامات التجارية", href: "/inventory/brands" },
          { title: "وحدات القياس", href: "/inventory/units" },
        ]
      },
      {
        title: "ملصقات الباركود والـ QR",
        href: "/inventory/barcodes",
        icon: <QrCode size={20} />,
      },
    ]
  },
  {
    headline: "الصيانة والخدمات",
    items: [
      {
        title: "قسم الخدمة والصيانة",
        icon: <Wrench size={20} />,
        children: [
          { title: "أعمال وتذاكر الصيانة", href: "/maintenance/tickets" },
          { title: "فنيو الصيانة", href: "/maintenance/technicians" },
          { title: "تصنيفات وقوائم التحقق", href: "/maintenance/checklists" },
        ]
      },
    ]
  },
  {
    headline: "المالية والحسابات العامة",
    items: [
      {
        title: "الحسابات العامة",
        icon: <BookOpen size={20} />,
        children: [
          { title: "لوحة تحكم الحسابات", href: "/accounting/dashboard" },
          { title: "شجرة الحسابات", href: "/accounting/chart" },
          { title: "ميزان المراجعة", href: "/accounting/trial-balance" },
          { title: "الأرباح والخسائر", href: "/accounting/pl" },
          { title: "دليل المصروفات", href: "/accounting/expenses" },
          { title: "المدفوعات والمقبوضات", href: "/accounting/payments" },
        ]
      },
      {
        title: "نظام الشركاء وحقوق الملكية",
        href: "/accounting/partners",
        icon: <Briefcase size={20} />,
      },
    ]
  },
  {
    headline: "الموارد البشرية والتحول",
    items: [
      {
        title: "إدارة الموارد البشرية (HRM)",
        icon: <Users size={20} />,
        children: [
          { title: "لوحة تحكم الـ HR", href: "/hr/dashboard" },
          { title: "قائمة ملفات الموظفين", href: "/hr/employees" },
          { title: "سجل الحضور والغياب اليومي", href: "/hr/attendance" },
          { title: "طلبات الإجازات", href: "/hr/leaves" },
          { title: "مسيرات الرواتب الشهرية", href: "/hr/payroll" },
          { title: "جدول المتقدمين الحاليين", href: "/hr/candidates" },
          { title: "شواغر الوظائف المتاحة", href: "/hr/jobs" },
          { title: "مركز التقارير الشاملة", href: "/hr/reports" },
        ]
      },
      {
        title: "مكتب التحول الرقمي",
        icon: <TrendingUp size={20} />,
        children: [
          { title: "مبادرات التحول", href: "/digital/initiatives" },
          { title: "تقييم المهارات الرقمية", href: "/digital/skills" },
        ]
      },
      {
        title: "إعدادات الموارد البشرية",
        icon: <Settings2 size={20} />,
        children: [
          { title: "الشركات والفروع", href: "/hr/settings/branches" },
          { title: "فترات العمل (Shifts)", href: "/hr/settings/shifts" },
          { title: "الإدارات والأقسام", href: "/hr/settings/departments" },
          { title: "المسميات الوظيفية والتعيينات", href: "/hr/settings/titles" },
          { title: "أنواع الإجازات الرسمية", href: "/hr/settings/leave-types" },
          { title: "إدارة العطلات الرسمية", href: "/hr/settings/holidays" },
        ]
      },
    ]
  },
];

export const accountantMenu = [
  {
    headline: "الرئيسية والتحليلات",
    items: [
      { title: "لوحة التحكم", href: "/dashboard", icon: <LayoutDashboard size={20} /> },
      { title: "تقارير النظام", href: "/reports", icon: <ClipboardList size={20} /> },
      { title: "سجل التنبيهات", href: "/alerts", icon: <Bell size={20} /> },
    ]
  },
  {
    headline: "العمليات التجارية والبيع",
    items: [
      {
        title: "المبيعات والعملاء",
        icon: <ShoppingCart size={20} />,
        children: [
          { title: "العملاء", href: "/sales/customers" },
          { title: "فواتير البيع", href: "/sales/invoices" },
          { title: "عروض الأسعار", href: "/sales/quotes" },
          { title: "مرتجع المبيعات", href: "/sales/returns" },
        ]
      },
      {
        title: "المشتريات والموردين",
        icon: <Truck size={20} />,
        children: [
          { title: "الموردون", href: "/purchases/suppliers" },
          { title: "فواتير الشراء", href: "/purchases/invoices" },
          { title: "مرتجع المشتريات", href: "/purchases/returns" },
        ]
      },
    ]
  },
  {
    headline: "المالية والحسابات العامة",
    items: [
      {
        title: "الحسابات العامة",
        icon: <BookOpen size={20} />,
        children: [
          { title: "لوحة تحكم الحسابات", href: "/accounting/dashboard" },
          { title: "شجرة الحسابات", href: "/accounting/chart" },
          { title: "ميزان المراجعة", href: "/accounting/trial-balance" },
          { title: "الأرباح والخسائر", href: "/accounting/pl" },
          { title: "دليل المصروفات", href: "/accounting/expenses" },
          { title: "المدفوعات والمقبوضات", href: "/accounting/payments" },
        ]
      },
      {
        title: "نظام الشركاء وحقوق الملكية",
        href: "/accounting/partners",
        icon: <Briefcase size={20} />,
      },
    ]
  },
];

export const cashierMenu = [
  {
    headline: "الرئيسية والتحليلات",
    items: [
      { title: "لوحة التحكم", href: "/dashboard", icon: <LayoutDashboard size={20} /> },
      { title: "سجل التنبيهات", href: "/alerts", icon: <Bell size={20} /> },
    ]
  },
  {
    headline: "العمليات التجارية والبيع",
    items: [
      {
        title: "نقطة البيع (POS)",
        icon: <MonitorSmartphone size={20} />,
        highlight: true,
        children: [
          { title: "شاشة البيع السريعة", href: "/pos" },
          { title: "إدارة وتقارير الورديات", href: "/pos/shifts" },
        ]
      },
      {
        title: "المبيعات والعملاء",
        icon: <ShoppingCart size={20} />,
        children: [
          { title: "العملاء", href: "/sales/customers" },
          { title: "فواتير البيع", href: "/sales/invoices" },
          { title: "عروض الأسعار", href: "/sales/quotes" },
          { title: "مرتجع المبيعات", href: "/sales/returns" },
        ]
      },
    ]
  },
];

export const storekeeperMenu = [
  {
    headline: "الرئيسية والتحليلات",
    items: [
      { title: "لوحة التحكم", href: "/dashboard", icon: <LayoutDashboard size={20} /> },
      { title: "سجل التنبيهات", href: "/alerts", icon: <Bell size={20} /> },
    ]
  },
  {
    headline: "العمليات التجارية والبيع",
    items: [
      {
        title: "المشتريات والموردين",
        icon: <Truck size={20} />,
        children: [
          { title: "الموردون", href: "/purchases/suppliers" },
          { title: "فواتير الشراء", href: "/purchases/invoices" },
          { title: "مرتجع المشتريات", href: "/purchases/returns" },
        ]
      },
    ]
  },
  {
    headline: "المخازن ودليل المنتجات",
    items: [
      {
        title: "المخزون والمستودعات",
        icon: <Warehouse size={20} />,
        children: [
          { title: "المستودعات", href: "/inventory/warehouses" },
          { title: "رصيد المخزون", href: "/inventory/stock" },
          { title: "تحويل المخزون", href: "/inventory/transfers" },
          { title: "التوالف ومفقودات البضائع", href: "/inventory/damages" },
        ]
      },
      {
        title: "دليل الأصناف والمنتجات",
        icon: <Package size={20} />,
        children: [
          { title: "الأصناف", href: "/inventory/products" },
          { title: "الأقسام", href: "/inventory/categories" },
          { title: "العلامات التجارية", href: "/inventory/brands" },
          { title: "وحدات القياس", href: "/inventory/units" },
        ]
      },
      {
        title: "ملصقات الباركود والـ QR",
        href: "/inventory/barcodes",
        icon: <QrCode size={20} />,
      },
    ]
  },
];

export const hrMenu = [
  {
    headline: "الرئيسية والتحليلات",
    items: [
      { title: "لوحة التحكم", href: "/dashboard", icon: <LayoutDashboard size={20} /> },
      { title: "سجل التنبيهات", href: "/alerts", icon: <Bell size={20} /> },
    ]
  },
  {
    headline: "الموارد البشرية والتحول",
    items: [
      {
        title: "إدارة الموارد البشرية (HRM)",
        icon: <Users size={20} />,
        children: [
          { title: "لوحة تحكم الـ HR", href: "/hr/dashboard" },
          { title: "قائمة ملفات الموظفين", href: "/hr/employees" },
          { title: "سجل الحضور والغياب اليومي", href: "/hr/attendance" },
          { title: "طلبات الإجازات", href: "/hr/leaves" },
          { title: "مسيرات الرواتب الشهرية", href: "/hr/payroll" },
          { title: "جدول المتقدمين الحاليين", href: "/hr/candidates" },
          { title: "شواغر الوظائف المتاحة", href: "/hr/jobs" },
          { title: "مركز التقارير الشاملة", href: "/hr/reports" },
        ]
      },
      {
        title: "مكتب التحول الرقمي",
        icon: <TrendingUp size={20} />,
        children: [
          { title: "مبادرات التحول", href: "/digital/initiatives" },
          { title: "تقييم المهارات الرقمية", href: "/digital/skills" },
        ]
      },
      {
        title: "إعدادات الموارد البشرية",
        icon: <Settings2 size={20} />,
        children: [
          { title: "الشركات والفروع", href: "/hr/settings/branches" },
          { title: "فترات العمل (Shifts)", href: "/hr/settings/shifts" },
          { title: "الإدارات والأقسام", href: "/hr/settings/departments" },
          { title: "المسميات الوظيفية والتعيينات", href: "/hr/settings/titles" },
          { title: "أنواع الإجازات الرسمية", href: "/hr/settings/leave-types" },
          { title: "إدارة العطلات الرسمية", href: "/hr/settings/holidays" },
        ]
      },
    ]
  },
];

export const technicianMenu = [
  {
    headline: "الرئيسية والتحليلات",
    items: [
      { title: "لوحة التحكم", href: "/dashboard", icon: <LayoutDashboard size={20} /> },
      { title: "سجل التنبيهات", href: "/alerts", icon: <Bell size={20} /> },
    ]
  },
  {
    headline: "المخازن ودليل المنتجات",
    items: [
      {
        title: "المخزون والمستودعات",
        icon: <Warehouse size={20} />,
        children: [
          { title: "المستودعات", href: "/inventory/warehouses" },
          { title: "رصيد المخزون", href: "/inventory/stock" },
          { title: "تحويل المخزون", href: "/inventory/transfers" },
          { title: "التوالف ومفقودات البضائع", href: "/inventory/damages" },
        ]
      },
      {
        title: "دليل الأصناف والمنتجات",
        icon: <Package size={20} />,
        children: [
          { title: "الأصناف", href: "/inventory/products" },
          { title: "الأقسام", href: "/inventory/categories" },
          { title: "العلامات التجارية", href: "/inventory/brands" },
          { title: "وحدات القياس", href: "/inventory/units" },
        ]
      },
    ]
  },
  {
    headline: "الصيانة والخدمات",
    items: [
      {
        title: "قسم الخدمة والصيانة",
        icon: <Wrench size={20} />,
        children: [
          { title: "أعمال وتذاكر الصيانة", href: "/maintenance/tickets" },
          { title: "فنيو الصيانة", href: "/maintenance/technicians" },
          { title: "تصنيفات وقوائم التحقق", href: "/maintenance/checklists" },
        ]
      },
    ]
  },
];

export const salesmanMenu = [
  {
    headline: "الرئيسية والتحليلات",
    items: [
      { title: "لوحة التحكم", href: "/dashboard", icon: <LayoutDashboard size={20} /> },
      { title: "سجل التنبيهات", href: "/alerts", icon: <Bell size={20} /> },
    ]
  },
  {
    headline: "العمليات التجارية والبيع",
    items: [
      {
        title: "إدارة المبيعات",
        icon: <ShoppingCart size={20} />,
        children: [
          { title: "قائمة العملاء", href: "/sales/customers" },
          { title: "فواتير البيع", href: "/sales/invoices" },
          { title: "عروض الأسعار", href: "/sales/quotes" },
          { title: "مرتجع المبيعات", href: "/sales/returns" },
        ]
      },
      {
        title: "علاقات العملاء (CRM)",
        icon: <Users size={20} />,
        children: [
          { title: "زيارات الميدان", href: "/crm/visits" },
          { title: "متابعة العملاء", href: "/crm/followups" },
        ]
      }
    ]
  },
  {
    headline: "الأصناف والمخزون",
    items: [
      {
        title: "دليل المنتجات",
        icon: <Package size={20} />,
        children: [
          { title: "كتالوج الأصناف", href: "/inventory/products" },
          { title: "استعلام عن الرصيد", href: "/inventory/stock" },
        ]
      }
    ]
  }
];

export const viewerMenu = [
  {
    headline: "الرئيسية والتحليلات",
    items: [
      { title: "لوحة التحكم", href: "/dashboard", icon: <LayoutDashboard size={20} /> },
      { title: "سجل التنبيهات", href: "/alerts", icon: <Bell size={20} /> },
    ]
  },
  {
    headline: "الرقابة المالية والمحاسبية",
    items: [
      {
        title: "الحسابات العامة",
        icon: <BookOpen size={20} />,
        children: [
          { title: "شجرة الحسابات", href: "/accounting/chart" },
          { title: "ميزان المراجعة", href: "/accounting/trial-balance" },
          { title: "القيود اليومية", href: "/accounting/journal" },
          { title: "الأرباح والخسائر", href: "/accounting/pl" },
        ]
      },
    ]
  },
  {
    headline: "سجلات النظام والتقارير",
    items: [
      { title: "سجل نشاط المستخدمين", href: "/reports/activity", icon: <Users size={20} /> },
      { title: "مركز التقارير الشاملة", href: "/reports", icon: <ClipboardList size={20} /> },
    ]
  }
];

export const crmMenu = [
  {
    headline: "الرئيسية والتحليلات",
    items: [
      { title: "لوحة التحكم", href: "/dashboard", icon: <LayoutDashboard size={20} /> },
      { title: "سجل التنبيهات", href: "/alerts", icon: <Bell size={20} /> },
    ]
  },
  {
    headline: "إدارة علاقات العملاء (CRM)",
    items: [
      {
        title: "العملاء والتذاكر",
        icon: <Users size={20} />,
        children: [
          { title: "العملاء المحتملين", href: "/crm/leads" },
          { title: "التذاكر والشكاوى", href: "/crm/tickets" },
          { title: "المتابعات والمكالمات", href: "/crm/calls" },
        ]
      },
    ]
  },
  {
    headline: "أداء المبيعات",
    items: [
      {
        title: "أداء المناديب",
        icon: <Briefcase size={20} />,
        children: [
          { title: "تقييم أداء المناديب", href: "/crm/salesmen-performance" },
          { title: "سجل الزيارات الميدانية", href: "/crm/visits" },
        ]
      }
    ]
  }
];

export const roleMenus = {
  ADMIN: adminMenu,
  MANAGER: managerMenu,
  ACCOUNTANT: accountantMenu,
  CASHIER: cashierMenu,
  STOREKEEPER: storekeeperMenu,
  HR: hrMenu,
  TECHNICIAN: technicianMenu,
  SALESMAN: salesmanMenu,
  VIEWER: viewerMenu,
  CRM: crmMenu,
};
