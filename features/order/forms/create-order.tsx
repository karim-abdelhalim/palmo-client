"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { CreateOrderDto, CreateOrderSchema } from "../order.validation";
import { createOrder } from "../order.service";
import { useRouter } from "next/navigation";
import { onSuccessOrder } from "@/app/admin/dashboard/orders/page";

interface CreateOrderFormProps {
  identifierCustomer?: string;
  setOpen?: (open: boolean) => void;
  orderItems: CreateOrderDto["orderItems"];
}

export default function CreateOrderForm({
  identifierCustomer,
  orderItems,
  setOpen,
}: CreateOrderFormProps) {
  const router = useRouter();
  return (
    <CustomForm
      storageKey={`create-order-form-${identifierCustomer}`}
      title="إضافة طلب"
      description="اختار عميلًا موجودًا أو أدخل بيانات عميل جديد، ثم حدد أول صنف في الطلب. باقي الأصناف والخدمات تتضاف من صفحة الطلب."
      submitText="إنشاء الطلب"
      useStorage={false}
      schema={CreateOrderSchema}
      defaultValues={{
        identifierCustomer,
        orderItems,
        amount: undefined,
      }}
      inputs={[
        {
          name: "identifierCustomer",
          label: "رقم العميل",
          type: InputType.TEXT,
          placeholder: "أدخل رقم العميل",
          hidden: !!identifierCustomer,
        },
        {
          name: "amount",
          label: "العربون",
          type: InputType.NUMBER,
          placeholder: "أدخل المبلغ المدفوع (اختياري)",
        },
      ]}
      onSubmit={createOrder}
      onSuccess={async (data) => {
        await onSuccessOrder();
        if (setOpen) setOpen(false);
        router.push(`/admin/dashboard/orders/${data.data.id}`);
      }}
    />
  );
}
