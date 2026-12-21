"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Eye,
  MessageCircle,
  Pen,
  Phone,
  ShoppingCart,
  Trash2,
  User,
} from "lucide-react";
import CustomTable, { DataTableProps } from "@/components/table/custom-table";
import { HeaderTableProps } from "@/components/table/header-table";
import { getOrders } from "@/features/order/order.service";
import DeleteOrderForm from "@/features/order/forms/delete-order";
import {
  orderStatusLabels,
  type Order as OrderType,
} from "@/features/order/order.types";
import { useDialogStore } from "@/store/dialog-store";
import { queryClient } from "@/lib/query-client";
import { useRouter } from "next/navigation";
import { GetAllOrderDto } from "@/features/order/order.validation";
import CustomPopover from "@/components/custom-popover";
import { Badge } from "@/components/ui/badge";
import CreateOrderItems from "./components/create-order-items";
import UpdateOrderStatusForm from "@/features/order/forms/update-order-status";

export const onSuccessOrder = async () => {
  await Promise.all([
    queryClient.refetchQueries({ queryKey: ["dashboard"] }),
    queryClient.refetchQueries({ queryKey: ["orders"] }),
    queryClient.refetchQueries({ queryKey: ["customers"] }),
    queryClient.refetchQueries({ queryKey: ["catalogs"] }),
    queryClient.refetchQueries({ queryKey: ["products"] }),
  ]);
};

export default function OrderPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { openDialog } = useDialogStore();
  const router = useRouter();

  const [filters, setFilters] = useState<Pick<GetAllOrderDto, "status">>({
    status: undefined,
  });

  const { data, error, isLoading } = useQuery({
    queryKey: ["orders", search, page, filters],
    queryFn: () =>
      getOrders({
        search,
        page,
        limit: 10,
        sortOrder: "desc",
        status: filters.status,
      }),
    placeholderData: (previousData) => previousData,
    select: (data) => data.data,
    retry: false,
    staleTime: Infinity,
  });

  const headerTable: HeaderTableProps = {
    title: "الطلبات",
    desc: "إدارة الطلبات",
    icon: <ShoppingCart />,
    header: {
      type: "children",
      children: <CreateOrderItems />,
    },
    search: {
      value: search,
      onChange: (value) => {
        setSearch(value);
        setPage(1);
      },
    },
    filters: {
      filters,
      onChange: (key, value) => {
        setFilters((prev) => ({
          ...prev,
          [key]: value,
        }));
        setPage(1);
      },
      options: [
        {
          key: "status",
          title: "الحالة",
          values: Object.entries(orderStatusLabels).map(([value, label]) => ({
            label,
            value,
          })),
        },
      ],
    },
  };

  const dataTable: DataTableProps<OrderType> = {
    isLoading,
    setPage,
    columns: [
      {
        key: "customerId",
        label: "العميل",
        disPlay: (row) => (
          <CustomPopover>{row.customer.name ?? "—"}</CustomPopover>
        ),
      },
      {
        key: "customer",
        label: "رقم الهاتف",
        disPlay: (row) => row.customer.phone ?? "—",
      },
      {
        key: "status",
        label: "الحالة",
        disPlay: (row) => <Badge>{orderStatusLabels[row.status]}</Badge>,
      },
      {
        key: "orderItems",
        label: "عدد الأصناف",
        disPlay: (row) => row.orderItems.length,
      },
      {
        key: "totalPrice",
        label: "الإجمالي",
        disPlay: (row) => `${row.totalPrice} ج.م`,
      },
      {
        key: "totalPaid",
        label: "المدفوع",
        disPlay: (row) => `${row.totalPaid} ج.م`,
      },
      {
        key: "remainingAmount",
        label: "المتبقي",
        disPlay: (row) => `${row.remainingAmount} ج.م`,
      },
      {
        key: "createdById",
        label: "أنشأه",
        disPlay: (row) => row.createdBy.name ?? "—",
      },
      {
        key: "createdAt",
        label: "تاريخ الإنشاء",
        disPlay: (row) => (
          <CustomPopover
            maxLength={20}
            popoverTrigger={row.createdAt.split(" ")[0]}
          >
            {row.createdAt}
          </CustomPopover>
        ),
      },
    ],
    actions: [
      {
        icon: <Eye />,
        label: "عرض الطلب",
        onClick: (row) => {
          router.push(`/admin/dashboard/orders/${row.id}`);
        },
      },
      {
        icon: <Pen />,
        label: "تغير حالة الطلب",
        onClick: (row) =>
          openDialog(
            <UpdateOrderStatusForm order={row} onSuccess={onSuccessOrder} />,
          ),
      },
      {
        icon: <User />,
        label: "عرض العميل",
        onClick: (row) => {
          router.push(`/admin/dashboard/customers/${row.customerId}`);
        },
      },
      {
        icon: <Phone />,
        label: "اتصال بالعميل",
        onClick: (row) => {
          window.location.href = `tel:${row.customer.phone}`;
        },
      },
      {
        icon: <MessageCircle />,
        label: "واتساب العميل",
        onClick: (row) => {
          window.open(
            `https://wa.me/2${row.customer.phone}`,
            "_blank",
            "noopener,noreferrer",
          );
        },
      },
      {
        icon: <Trash2 />,
        label: "حذف الطلب",
        onClick: (row) => {
          openDialog(
            <DeleteOrderForm order={row} onSuccess={onSuccessOrder} />,
          );
        },
      },
    ],
    rows: data?.items,
    pagination: data?.pagination,
    error,
  };

  return <CustomTable headerTable={headerTable} dataTable={dataTable} />;
}
