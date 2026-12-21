"use client";

import CardDashboard, { CardDashboardProps } from "@/components/card-dashboard";
import { getDashboardOverview } from "@/features/dashboard/dashboard.service";
import { DashboardStatsDto } from "@/features/dashboard/dashboard.validation";
import { handelDay } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  Wallet,
  ShoppingCart,
  Package,
  Users,
  Wrench,
  UserRound,
  Truck,
} from "lucide-react";
import LoadingDetails from "@/components/loading-details";
import { Button } from "@/components/ui/button";
import { useDialogStore } from "@/store/dialog-store";
import FilterDateFrom from "@/features/dashboard/forms/filter-date-from";
import { useAuthStore } from "@/store/auth-store";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const { openDialog } = useDialogStore();
  const { isAdmin } = useAuthStore();
  const router = useRouter();

  const [filters, setFilters] = useState<DashboardStatsDto>({
    startDate: handelDay(new Date(), "start"),
    endDate: handelDay(new Date(), "end"),
  });

  useEffect(() => {
    if (!isAdmin) {
      router.replace("/admin/dashboard/customers");
    }
  }, [isAdmin, router]);

  const { data, isLoading } = useQuery({
    queryKey: ["dashboard", filters.startDate, filters.endDate],
    queryFn: () => getDashboardOverview(filters),
    placeholderData: (previousData) => previousData,
    select: (data) => data.data,
    retry: false,
    staleTime: 60 * 1000,
    enabled: isAdmin,
  });

  if (isLoading) {
    return <LoadingDetails />;
  }

  if (!data) {
    return <div className="text-center">لا يوجد بيانات</div>;
  }

  const stats: CardDashboardProps[] = [
    {
      title: "الإحصائيات المالية",
      icon: Wallet,
      details: [
        { label: "إجمالي المبيعات", value: data.financial.totalSales },
        { label: "إجمالي المشتريات", value: data.financial.totalPurchases },
        { label: "إجمالي المصروفات", value: data.financial.totalExpenses },
        { label: "إجمالي الأرباح", value: data.financial.totalProfit },
        { label: "إجمالي الخسائر", value: data.financial.totalLoss },
        { label: "المستحقات", value: data.financial.totalReceivables },
        { label: "التحصيلات", value: data.financial.totalCollections },
      ],
    },
    {
      title: "الطلبات",
      icon: ShoppingCart,
      details: [
        { label: "إجمالي الطلبات", value: data.orders.totalOrders },
        { label: "قيد الانتظار", value: data.orders.pendingOrders },
        { label: "تم التأكيد", value: data.orders.confirmedOrders },
        { label: "قيد التجهيز", value: data.orders.preparedOrders },
        { label: "تم الشحن", value: data.orders.shippedOrders },
        { label: "تم التسليم", value: data.orders.deliveredOrders },
        { label: "ملغاة", value: data.orders.cancelledOrders },
        { label: "مرتجعة", value: data.orders.returnedOrders },
        { label: "مكتملة", value: data.orders.completedOrders },
      ],
    },
    {
      title: "المخزون",
      icon: Package,
      details: [
        { label: "عدد المنتجات", value: data.inventory.totalProducts },
        { label: "عناصر الكتالوج", value: data.inventory.totalCatalogItems },
        { label: "إجمالي المخزون", value: data.inventory.totalStock },
        { label: "تكلفة المخزون", value: data.inventory.totalStockCost },
        {
          label: "القيمة البيعية",
          value: data.inventory.totalStockRetailValue,
        },
        { label: "مخزون منخفض", value: data.inventory.lowStockItems },
        { label: "نفد المخزون", value: data.inventory.outOfStockItems },
      ],
    },
    {
      title: "العملاء",
      icon: Users,
      details: [
        { label: "إجمالي العملاء", value: data.customers.totalCustomers },
        { label: "عملاء جدد", value: data.customers.newCustomers },
        { label: "عملاء متكررون", value: data.customers.returningCustomers },
      ],
    },
    {
      title: "الخدمات",
      icon: Wrench,
      details: [
        { label: "عدد الخدمات", value: data.services.totalServices },
        { label: "مبيعات الخدمات", value: data.services.totalServicesSales },
        { label: "تكلفة الخدمات", value: data.services.totalServicesCost },
        { label: "أرباح الخدمات", value: data.services.totalServicesProfit },
        { label: "مرات الاستخدام", value: data.services.serviceUsageCount },
      ],
    },
    {
      title: "الموظفون",
      icon: UserRound,
      details: [
        { label: "إجمالي الموظفين", value: data.employees.totalEmployees },
        { label: "موظفون نشطون", value: data.employees.activeEmployees },
        {
          label: "طلبات تم إنشاؤها",
          value: data.employees.ordersCreatedByEmployees,
        },
      ],
    },
    {
      title: "الشحن",
      icon: Truck,
      details: [
        { label: "إجمالي الشحنات", value: data.shipping.totalShipments },
        { label: "تم التسليم", value: data.shipping.deliveredShipments },
        { label: "قيد الانتظار", value: data.shipping.pendingShipments },
        { label: "مرتجعة", value: data.shipping.returnedShipments },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button
          onClick={() =>
            openDialog(
              <FilterDateFrom
                defaultValues={filters}
                onSubmit={(values) => {
                  setFilters(values);
                }}
              />,
            )
          }
        >
          تصفية حسب التاريخ
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {stats.map((item) => (
          <CardDashboard
            key={item.title}
            title={item.title}
            icon={item.icon}
            details={item.details}
          />
        ))}
      </div>
    </div>
  );
}
