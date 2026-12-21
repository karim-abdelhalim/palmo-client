"use client";
import CustomPopover from "@/components/custom-popover";
import DisplayArray, { DisplayArrayProps } from "@/components/display-array";
import InfoDisplay, { InfoDisplayProps } from "@/components/info-display";
import LoadingDetails from "@/components/loading-details";
import { Button } from "@/components/ui/button";
import { getCustomer } from "@/features/customer/customer.service";
import { Order, orderStatusLabels } from "@/features/order/order.types";
import handleApiError from "@/lib/handle-api-error";
import { useQuery } from "@tanstack/react-query";
import {
  CalendarDays,
  Eye,
  MapPin,
  MapPinned,
  MessageCircle,
  Phone,
  ShoppingBag,
  ShoppingCart,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import CreateOrderItems from "../../orders/components/create-order-items";
import UpdateOrderStatusForm from "@/features/order/forms/update-order-status";
import { useDialogStore } from "@/store/dialog-store";
import { onSuccessOrder } from "@/features/order/orders.helpers";

export default function CustomerDetails() {
  const { customerId } = useParams<{ customerId: string }>();
  const { openDialog } = useDialogStore();

  const { data, isLoading, error } = useQuery({
    queryKey: ["customers", customerId],
    queryFn: () => getCustomer(customerId),
    select: (response) => response.data,
    enabled: !!customerId,
    staleTime: Infinity,
    retry: false,
  });

  useEffect(() => {
    if (error) {
      handleApiError(error, "حدث خطأ أثناء جلب بيانات العميل.");
    }
  }, [error]);

  if (isLoading) return <LoadingDetails />;

  if (!data) {
    return <div className="text-center">لا توجد بيانات للعميل</div>;
  }

  const dataCustomer: InfoDisplayProps = {
    title: data.name,
    desc: data.phone,
    action: (
      <div className="flex items-center gap-2">
        <Button asChild>
          <a
            href={`https://wa.me/2${data.phone.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle />
            واتساب
          </a>
        </Button>

        <Button variant="outline" asChild>
          <a href={`tel:${data.phone}`}>
            <Phone className="size-4" />
            اتصال
          </a>
        </Button>
      </div>
    ),
    items: [
      {
        label: "رقم الهاتف",
        icon: Phone,
        value: data.phone,
      },
      {
        label: "العنوان",
        icon: MapPin,
        value: data.address,
      },
      {
        label: "المحافظة",
        icon: MapPinned,
        value: data.governorate.name,
      },
      {
        label: "عدد الطلبات",
        icon: ShoppingBag,
        value: data.orders.length,
      },
      {
        label: "تاريخ التسجيل",
        icon: CalendarDays,
        value: (
          <CustomPopover
            maxLength={20}
            popoverTrigger={data.createdAt.split(" ")[0]}
          >
            {data.createdAt}
          </CustomPopover>
        ),
      },
    ],
  };

  const dataOrder: DisplayArrayProps<Order> = {
    data: data.orders,
    title: "الطلبات",
    desc: "إدارة طلبات العميل.",
    Icon: ShoppingCart,
    headerAction: <CreateOrderItems customer={{ ...data }} />,
    actions: (row) => (
      <div className="flex justify-around items-center flex-wrap">
        <Button variant="outline" asChild>
          <Link href={`/admin/dashboard/orders/${row.id}`}>
            <Eye />
            تفاصيل الطلب
          </Link>
        </Button>
        <Button
          disabled={row.status === "DELIVERED"}
          variant={"outline"}
          onClick={() =>
            openDialog(
              <UpdateOrderStatusForm order={row} onSuccess={onSuccessOrder} />,
            )
          }
        >
          تغير حالة الطلب
        </Button>
      </div>
    ),
    headers: [
      {
        key: "status",
        label: "الحالة",
        disPlay: (row) => orderStatusLabels[row.status],
      },
      {
        key: "orderItems",
        label: "عدد الأصناف",
        disPlay: (row) => `${row.orderItems.length}`,
      },
      {
        key: "totalPrice",
        label: "الإجمالي",
        disPlay: (row) => row.totalPrice,
      },
      { key: "totalPaid", label: "المدفوع", disPlay: (row) => row.totalPaid },
      {
        key: "remainingAmount",
        label: "المتبقي",
        disPlay: (row) => row.remainingAmount,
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
  };

  return (
    <section className="space-y-6">
      <InfoDisplay {...dataCustomer} />
      <DisplayArray {...dataOrder} />
    </section>
  );
}
