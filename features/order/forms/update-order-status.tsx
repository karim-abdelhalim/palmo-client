"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";

import { UpdateOrderSchema } from "../order.validation";
import {
  Order,
  orderStatusLabels,
  orderStatusTransitions,
} from "../order.types";
import { updateOrder } from "../order.service";
import { useCarrierOptions } from "@/hooks/use-options";

interface UpdateOrderStatusFormProps {
  order: Order;
  onSuccess?: () => void;
}

export default function UpdateOrderStatusForm({
  order,
  onSuccess,
}: UpdateOrderStatusFormProps) {
  const carrierSelect = useCarrierOptions();

  const nextStatuses = orderStatusTransitions[order.status];

  return (
    <CustomForm
      storageKey="update-order-status-form"
      useStorage={false}
      title="تغيير حالة الطلب"
      description={
        nextStatuses.length > 0
          ? `الحالة الحالية: ${orderStatusLabels[order.status]}. بيانات الشحن مطلوبة عند اختيار "تم الشحن" فقط.`
          : `الحالة الحالية: ${orderStatusLabels[order.status]}. لا توجد حالات تالية لهذا الطلب.`
      }
      submitText="تغيير الحالة"
      schema={UpdateOrderSchema}
      defaultValues={
        order.status !== "PREPARED"
          ? {
              shipment: {
                customerShippingCost:
                  order.customer.governorate.customerShippingCost,
                returnShippingCost: 20,
                notes: "لا يوجد ملاحظات",
              },
            }
          : undefined
      }
      inputs={[
        {
          name: "status",
          label: "الحالة الجديدة",
          type: InputType.SELECT,
          placeholder: "اختار الحالة",
          select: {
            options: nextStatuses.map((status) => ({
              label: orderStatusLabels[status],
              value: status,
            })),
          },
        },
        {
          name: "shipment.carrierId",
          label: "شركة الشحن (عند الشحن فقط)",
          type: InputType.SELECT,
          placeholder: "اختار شركة الشحن",
          select: carrierSelect,
          hidden: order.status !== "PREPARED",
        },
        {
          name: "shipment.trackingNumber",
          label: "رقم التتبع (عند الشحن فقط)",
          type: InputType.TEXT,
          placeholder: "أدخل رقم التتبع",
          hidden: order.status !== "PREPARED",
        },
        {
          name: "shipment.customerShippingCost",
          label: "تكلفة الشحن على العميل (عند الشحن فقط)",
          type: InputType.NUMBER,
          placeholder: "أدخل تكلفة الشحن على العميل",
          hidden: order.status !== "PREPARED",
        },
        {
          name: "shipment.actualShippingCost",
          label: "تكلفة الشحن الفعلية (عند الشحن فقط)",
          type: InputType.NUMBER,
          placeholder: "أدخل تكلفة الشحن الفعلية",
          hidden: order.status !== "PREPARED",
        },
        {
          name: "shipment.returnShippingCost",
          label: "تكلفة شحن المرتجع (عند الشحن فقط)",
          type: InputType.NUMBER,
          placeholder: "أدخل تكلفة شحن المرتجع",
          hidden: order.status !== "PREPARED",
        },
        {
          name: "shipment.notes",
          label: "ملاحظات الشحنة (عند الشحن فقط)",
          type: InputType.TEXTAREA,
          placeholder: "أدخل ملاحظات",
          hidden: order.status !== "PREPARED",
        },
      ]}
      onSubmit={({ status, shipment }) =>
        updateOrder(order.id, {
          status,
          shipment,
        })
      }
      onSuccess={onSuccess}
    />
  );
}
