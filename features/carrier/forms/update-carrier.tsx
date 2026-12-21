"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";

import { UpdateCarrierSchema } from "../carrier.validation";
import { updateCarrier } from "../carrier.service";
import { Carrier } from "../carrier.types";

interface UpdateCarrierFormProps {
  carrier: Carrier;
  onSuccess?: () => void;
}

export default function UpdateCarrierForm({
  carrier,
  onSuccess,
}: UpdateCarrierFormProps) {
  return (
    <CustomForm
      storageKey="update-carrier-form"
      useStorage={false}
      title="تعديل شركة الشحن"
      description="قم بتعديل بيانات شركة الشحن"
      submitText="حفظ التعديلات"
      schema={UpdateCarrierSchema}
      defaultValues={{
        name: carrier.name,
        trackingUrl: carrier.trackingUrl ?? "",
        returnShippingCost: carrier.returnShippingCost,
      }}
      inputs={[
        {
          name: "name",
          label: "الاسم",
          type: InputType.TEXT,
          placeholder: "أدخل اسم شركة الشحن",
        },
        {
          name: "trackingUrl",
          label: "رابط التتبع",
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
        updateCarrier(carrier.id, {
          ...values,
          trackingUrl: trackingUrl || undefined,
        })
      }
      onSuccess={onSuccess}
    />
  );
}
