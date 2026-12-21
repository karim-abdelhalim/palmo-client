"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";

import { UpdateGovernorateSchema } from "../governorate.validation";
import { updateGovernorate } from "../governorate.service";
import { Governorate } from "../governorate.types";

interface UpdateGovernorateFormProps {
  governorate: Governorate;
  onSuccess?: () => void;
}

export default function UpdateGovernorateForm({
  governorate,
  onSuccess,
}: UpdateGovernorateFormProps) {
  return (
    <CustomForm
      storageKey="update-governorate-form"
      useStorage={false}
      title="تعديل المحافظة"
      description="قم بتعديل بيانات المحافظة"
      submitText="حفظ التعديلات"
      schema={UpdateGovernorateSchema}
      defaultValues={{
        name: governorate.name,
        customerShippingCost: governorate.customerShippingCost,
        isActive: governorate.isActive,
      }}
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
        {
          name: "isActive",
          label: "الحالة",
          type: InputType.SWITCH,
        },
      ]}
      onSubmit={(values) => updateGovernorate(governorate.id, values)}
      onSuccess={onSuccess}
    />
  );
}
