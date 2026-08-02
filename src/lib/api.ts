// Mock API - returns static data without backend
const mockApi = {
  get: (url: string): Promise<{ data: any }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: getMockData(url) });
      }, 100);
    });
  },
  post: (url: string, data?: any): Promise<{ data: any }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: getMockData(url, data) });
      }, 100);
    });
  },
  put: (url: string, data?: any): Promise<{ data: any }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: { success: true, message: "Updated successfully" } });
      }, 100);
    });
  },
  delete: (url: string): Promise<{ data: any }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: { success: true, message: "Deleted successfully" } });
      }, 100);
    });
  }
};

function getMockData(url: string, body?: any) {
  // Mock categories
  if (url.includes("/categories")) {
    return {
      success: true,
      data: []
    };
  }

  // mock brands
  if (url.includes("/brands")) {
    return {
      success: true,
      data: []
    };
  }

  // mock units
  if (url.includes("/units")) {
    return {
      success: true,
      data: []
    };
  }

  // mock products
  if (url.includes("/products")) {
    return {
      success: true,
      data: [],
      total: 0,
      page: 1,
      pageSize: 10,
      totalPages: 0
    };
  }

  // mock products stats
  if (url.includes("/products/stats")) {
    return {
      success: true,
      data: { total: 0, active: 0, lowStock: 0, outOfStock: 0 }
    };
  }

  // mock warehouses
  if (url.includes("/warehouses")) {
    return {
      success: true,
      data: []
    };
  }

  // mock stock
  if (url.includes("/stock") && !url.includes("/transfers")) {
    return {
      success: true,
      data: []
    };
  }

  // mock stock transfers
  if (url.includes("/stock/transfers")) {
    return {
      success: true,
      data: [],
      total: 0,
      page: 1,
      pageSize: 10,
      totalPages: 0
    };
  }

  // mock auth login
  if (url.includes("/auth/login")) {
    const userEmail = body?.email || "admin@store.com";
    
    let role = "ADMIN";
    let name = "المدير العام";

    switch(userEmail) {
      case "manager@store.com": role = "MANAGER"; name = "مدير النظام"; break;
      case "accountant@store.com": role = "ACCOUNTANT"; name = "المحاسب المالي"; break;
      case "cashier@store.com": role = "CASHIER"; name = "كاشير POS"; break;
      case "storekeeper@store.com": role = "STOREKEEPER"; name = "أمين المخزن"; break;
      case "hr@store.com": role = "HR"; name = "الموارد البشرية"; break;
      case "salesman@store.com": role = "SALESMAN"; name = "مندوب المبيعات"; break;
      case "technician@store.com": role = "TECHNICIAN"; name = "في الصيانة"; break;
      case "viewer@store.com": role = "VIEWER"; name = "مراجع الحسابات"; break;
      case "admin@store.com":
      default: role = "ADMIN"; name = "المدير العام"; break;
    }

    return {
      token: "mock_jwt_token_" + Date.now(),
      user: {
        id: 1,
        name,
        email: userEmail,
        role
      }
    };
  }

  // mock auth me
  if (url.includes("/auth/me")) {
    return {
      id: 1,
      name: "",
      email: "",
      role: "",
      isActive: true,
      createdAt: "",
      lastLoginAt: ""
    };
  }

  // default mock response
  return { success: true, data: [] };
}

export default mockApi;