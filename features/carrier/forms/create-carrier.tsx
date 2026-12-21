"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { CreateCarrierSchema } from "../carrier.validation";
import { createCarrier } from "../carrier.service";

export default function CreateCarrierForm({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  return (
    <CustomForm
      storageKey="create-carrier-form"
      title="إضافة شركة شحن"
      description="أدخل بيانات شركة الشحن الجديدة"
      submitText="إنشاء شركة الشحن"
      schema={CreateCarrierSchema}
      inputs={[
        {
          name: "name",
          label: "الاسم",
          type: InputType.TEXT,
          placeholder: "أدخل اسم شركة الشحن",
        },
        {
          name: "trackingUrl",
          label: "رابط التتبع (اختياري)",
          type: InputType.TEXT,
          placeholder: "https://example.com/track",
        },
        {
          name: "returnShippingCost",
          label: "تكلفة شحن المرتجع",
          type: InputType.NUMBER,
          placeholder: "أدخل تكلفة شحن المرتجع",
        },
      ]}
      onSubmit={({ trackingUrl, ...values }) =>
        createCarrier({
          name: values.name,
          trackingUrl,
          returnShippingCost: values.returnShippingCost,
        })
      }
      onSuccess={onSuccess}
    />
  );
}
