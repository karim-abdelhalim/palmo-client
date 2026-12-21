export interface DashboardProductItemDto {
  catalogId: string;
  productName: string;
  catalogName: string;
  quantity: number;
  profit: number;
}

export interface DashboardServiceItemDto {
  serviceName: string;
  usageCount: number;
  totalSales: number;
  totalCost: number;
  totalProfit: number;
}

export interface DashboardEmployeeItemDto {
  userId: string;
  name: string;
  ordersCount: number;
  totalSales: number;
}

export interface DashboardOverviewDto {
  financial: {
    totalSales: number;
    totalPurchases: number;
    totalExpenses: number;
    totalProfit: number;
    totalLoss: number;
    totalReceivables: number;
    totalCollections: number;
  };

  orders: {
    totalOrders: number;
    pendingOrders: number;
    confirmedOrders: number;
    preparedOrders: number;
    shippedOrders: number;
    deliveredOrders: number;
    cancelledOrders: number;
    returnedOrders: number;
    completedOrders: number;
  };

  inventory: {
    totalProducts: number;
    totalCatalogItems: number;
    totalStock: number;
    totalStockCost: number;
    totalStockRetailValue: number;
    lowStockItems: number;
    outOfStockItems: number;
    topSellingProducts: DashboardProductItemDto[];
    leastSellingProducts: DashboardProductItemDto[];
    topProfitableProducts: DashboardProductItemDto[];
  };

  customers: {
    totalCustomers: number;
    newCustomers: number;
    returningCustomers: number;
  };

  services: {
    totalServices: number;
    totalServicesSales: number;
    totalServicesCost: number;
    totalServicesProfit: number;
    topSellingServices: DashboardServiceItemDto[];
    serviceUsageCount: number;
  };

  employees: {
    totalEmployees: number;
    activeEmployees: number;
    ordersCreatedByEmployees: number;
    salesByEmployees: DashboardEmployeeItemDto[];
  };

  shipping: {
    totalShipments: number;
    deliveredShipments: number;
    pendingShipments: number;
    returnedShipments: number;
  };
}
