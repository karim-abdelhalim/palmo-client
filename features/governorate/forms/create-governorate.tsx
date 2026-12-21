"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";

import { CreateGovernorateSchema } from "../governorate.validation";
import { createGovernorate } from "../governorate.service";

interface CreateGovernorateFormProps {
  onSuccess?: () => void;
}

export default function CreateGovernorateForm({
  onSuccess,
}: CreateGovernorateFormProps) {
  return (
    <CustomForm
      storageKey="create-governorate-form"
      title="إضافة محافظة"
      description="أدخل بيانات المحافظة وتكلفة الشحن للعميل"
      submitText="إنشاء"
      schema={CreateGovernorateSchema}
      inputs={[
        {
          name: "name",
          label: "اسم المحافظة",
          type: InputType.TEXT,
          placeholder: "أدخل اسم المحافظة",
        },
        {
          name: "customerShippingCost",
          label: "تكلفة الشحن للعميل",
          type: InputType.NUMBER,
          placeholder: "أدخل تكلفة الشحن",
        },
      ]}
      onSubmit={createGovernorate}
      onSuccess={onSuccess}
    />
  );
}
