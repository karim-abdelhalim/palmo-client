"use client";
import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { DeleteOrderSchema } from "../order.validation";
import z from "zod";
import { deleteOrder } from "../order.service";
import { Order } from "../order.types";

interface DeleteOrderFormProps {
  order: Order;
  onSuccess?: () => void;
}

export default function DeleteOrderForm({
  order,
  onSuccess,
}: DeleteOrderFormProps) {
  return (
    <CustomForm
      storageKey="delete-order-form"
      title="حذف الطلب"
      description={`هل أنت متأكد من حذف طلب العميل ${order.customer?.name ?? ""}؟ الحذف متاح للطلبات قيد الانتظار والمؤكدة فقط، وبيرجّع المخزون للطلبات المؤكدة. اكتب كلمة حذف للتأكيد.`}
      submitText="حذف الطلب"
      schema={DeleteOrderSchema.extend({
        confirmation: z.string().refine((value) => value === "حذف", {
          message: "يجب كتابة كلمة حذف للتأكيد",
        }),
      })}
      defaultValues={{
        orderId: order.id,
        confirmation: "",
      }}
      inputs={[
        {
          name: "confirmation",
          label: "تأكيد الحذف",
          type: InputType.TEXT,
          placeholder: "اكتب حذف",
        },
      ]}
      onSubmit={() => deleteOrder(order.id)}
      onSuccess={onSuccess}
    />
  );
}
