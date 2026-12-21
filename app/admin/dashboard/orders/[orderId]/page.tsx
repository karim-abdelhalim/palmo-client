"use client";

import InfoDisplay, { InfoDisplayProps } from "@/components/info-display";
import LoadingDetails from "@/components/loading-details";
import { Button } from "@/components/ui/button";
import UpdateOrderStatusForm from "@/features/order/forms/update-order-status";
import { getOrder } from "@/features/order/order.service";
import { Order, orderStatusLabels } from "@/features/order/order.types";
import handleApiError from "@/lib/handle-api-error";
import { useAuthStore } from "@/store/auth-store";
import { useDialogStore } from "@/store/dialog-store";
import { useQuery } from "@tanstack/react-query";
import {
  Banknote,
  Barcode,
  Calendar,
  CalendarCheck,
  CircleDollarSign,
  ClipboardList,
  Clock,
  Hash,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  RotateCcw,
  StickyNote,
  TrendingDown,
  TrendingUp,
  Truck,
  User,
  User2,
  Wallet,
} from "lucide-react";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import CustomPopover from "@/components/custom-popover";
import CustomTable, { CustomTableProps } from "@/components/table/custom-table";
import DisplayOrderItemServices from "../components/display-order-item-services";
import { onSuccessOrder } from "@/features/order/orders.helpers";

export default function OrderDetails() {
  const { orderId } = useParams<{ orderId: string }>();
  const { isAdmin } = useAuthStore();
  const { openDialog } = useDialogStore();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["orders", orderId],
    queryFn: () => getOrder(orderId),
    select: (response) => response.data,
    enabled: !!orderId,
    staleTime: Infinity,
    retry: false,
  });

  useEffect(() => {
    if (isError) {
      handleApiError(error, "حدث خطأ أثناء جلب بيانات الطلب.");
    }
  }, [isError, error]);

  if (isLoading) return <LoadingDetails />;

  if (isError) return null;

  if (!data) {
    return <div className="text-center">لا توجد بيانات للطلب</div>;
  }

  const customerInfo: InfoDisplayProps = {
    title: "بيانات العميل",
    desc: "معلومات التواصل والعنوان والبيانات الأساسية للعميل",
    action: (
      <div className="flex gap-2">
        <Button asChild>
          <a href={`tel:${data.customer.phone}`}>
            <Phone className="size-4" />
            اتصال
          </a>
        </Button>

        <Button asChild variant="outline">
          <a
            href={`https://wa.me/2${data.customer.phone}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="size-4" />
            واتساب
          </a>
        </Button>
      </div>
    ),
    items: [
      { label: "اسم العميل", value: data.customer.name, icon: User },
      { label: "رقم الهاتف", value: data.customer.phone, icon: Phone },
      { label: "العنوان", value: data.customer.address, icon: MapPin },
      {
        label: "المحافظة",
        value: data.customer.governorate.name,
        icon: MapPin,
      },
      {
        label: "تاريخ الإضافة",
        value: (
          <CustomPopover popoverTrigger={data.customer.createdAt.split(" ")[0]}>
            {data.customer.createdAt}
          </CustomPopover>
        ),
        icon: Calendar,
      },
    ],
  };

  const orderInfo: InfoDisplayProps = {
    title: "بيانات الطلب",
    desc: "تفاصيل الطلب وحالته والملخص المالي",
    action: (
      <Button
        disabled={data.status === "DELIVERED"}
        onClick={() =>
          openDialog(
            <UpdateOrderStatusForm order={data} onSuccess={onSuccessOrder} />,
          )
        }
      >
        تغير حالة الطلب
      </Button>
    ),
    items: [
      { label: "رقم الطلب", value: data.id, icon: Hash },
      {
        label: "حالة الطلب",
        value: orderStatusLabels[data.status],
        icon: ClipboardList,
      },
      {
        label: "إجمالي التكلفة",
        value: `${data.totalCost} ج.م`,
        icon: Wallet,
        hidden: !isAdmin,
      },
      {
        label: "إجمالي السعر",
        value: `${data.totalPrice} ج.م`,
        icon: Banknote,
      },
      {
        label: "إجمالي الربح",
        value: `${data.totalProfit} ج.م`,
        icon: TrendingUp,
        hidden: !isAdmin,
      },
      {
        label: "إجمالي المدفوع",
        value: `${data.totalPaid} ج.م`,
        icon: CircleDollarSign,
      },
      {
        label: "المبلغ المتبقي",
        value: `${data.remainingAmount} ج.م`,
        icon: Clock,
      },
      {
        label: "خسائر الإرجاع المتوقعة",
        value: `${data.totalLoss} ج.م`,
        icon: TrendingDown,
        hidden: !isAdmin,
      },
      {
        label: "تاريخ إنشاء الطلب",
        value: (
          <CustomPopover popoverTrigger={data.createdAt.split(" ")[0]}>
            {data.createdAt}
          </CustomPopover>
        ),
        icon: Calendar,
      },
      {
        label: "أنشأه",
        value: data.createdBy.name,
        icon: User2,
      },
    ],
  };

  const shipmentInfo: InfoDisplayProps = {
    title: "بيانات الشحن",
    desc: "تفاصيل شركة الشحن والتتبع والتكاليف وحالة التسليم",
    action: (
      <Button disabled={!data.shipment?.carrier?.trackingUrl} asChild>
        <a
          href={`${data.shipment?.carrier?.trackingUrl}${data.shipment?.trackingNumber}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          تتبع الشحنة
        </a>
      </Button>
    ),
    items: [
      {
        label: "رقم الشحنة",
        value: data.shipment?.id,
        icon: Hash,
      },
      {
        label: "رقم التتبع",
        value: data.shipment?.trackingNumber || "غير متوفر",
        icon: Barcode,
      },
      {
        label: "شركة الشحن",
        value: data.shipment?.carrier?.name || "غير متوفر",
        icon: Barcode,
      },
      {
        label: "تكلفة الشحن على العميل",
        value: `${data.shipment?.customerShippingCost} ج.م`,
        icon: Wallet,
      },
      {
        label: "تكلفة الشحن الفعلية",
        value: `${data.shipment?.actualShippingCost} ج.م`,
        icon: Truck,
        hidden: !isAdmin,
      },
      {
        label: "تكلفة شحن الإرجاع",
        value: `${data.shipment?.returnShippingCost} ج.م`,
        icon: RotateCcw,
        hidden: !isAdmin,
      },
      {
        label: "تاريخ التسليم",
        value: data.shipment?.deliveredAt || "لم يتم التسليم",
        icon: CalendarCheck,
      },
      {
        label: "ملاحظات الشحن",
        value: data.shipment?.notes || "لا توجد ملاحظات",
        icon: StickyNote,
      },
      {
        label: "تاريخ إنشاء الشحنة",
        value: (
          <CustomPopover
            popoverTrigger={data.shipment?.createdAt.split(" ")[0]}
          >
            {data.shipment?.createdAt}
          </CustomPopover>
        ),
        icon: Calendar,
      },
    ],
  };

  const orderItemsTable: CustomTableProps<Order["orderItems"][number]> = {
    dataTable: {
      columns: [
        {
          label: "المنتج",
          disPlay: (row) => row.catalog.productName,
        },
        {
          label: "الصنف",
          disPlay: (row) => row.catalog.name,
        },
        {
          label: "الكمية",
          disPlay: (row) => row.quantity,
        },
        {
          label: "بيع الوحدة",
          disPlay: (row) => row.unitPrice,
        },
        {
          label: "شراء الوحدة",
          disPlay: (row) => row.unitCost,
          hidden: !isAdmin,
        },
        {
          label: "الخدمات",
          disPlay: (row) => (
            <DisplayOrderItemServices services={row.orderItemServices} />
          ),
        },
        {
          label: "تكلفة المنتج",
          disPlay: (row) => row.productTotalCost,
          hidden: !isAdmin,
        },
        {
          label: "بيع المنتج",
          disPlay: (row) => row.productTotalPrice,
        },
        {
          label: "تكلفة الخدمات",
          disPlay: (row) => row.servicesTotalCost,
          hidden: !isAdmin,
        },
        {
          label: "بيع الخدمات",
          disPlay: (row) => row.servicesTotalPrice,
        },
        {
          label: "الإجمالي تكلفة",
          disPlay: (row) => row.totalCost,
          hidden: !isAdmin,
        },
        {
          label: "الإجمالي بيع",
          disPlay: (row) => row.totalPrice,
        },
        {
          label: "الربح",
          disPlay: (row) => row.totalProfit,
          hidden: !isAdmin,
        },
      ],
      rows: data.orderItems,
    },
    headerTable: {
      title: "تفاصيل المنتجات",
      desc: "عرض المنتجات والكميات والأسعار والخدمات المضافة لكل منتج",
      icon: <Package />,
    },
  };

  return (
    <section className="space-y-6">
      <InfoDisplay {...customerInfo} />
      <InfoDisplay {...orderInfo} />
      {data.shipment && <InfoDisplay {...shipmentInfo} />}
      <CustomTable {...orderItemsTable} />
    </section>
  );
}
