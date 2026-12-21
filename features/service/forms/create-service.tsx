"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { CreateServiceSchema } from "../service.validation";
import { createService } from "../service.service";

export default function CreateServiceForm({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  return (
    <CustomForm
      storageKey="create-service-form"
      title="إضافة خدمة"
      description="أدخل بيانات الخدمة الجديدة"
      submitText="إنشاء الخدمة"
      schema={CreateServiceSchema}
      inputs={[
        {
          name: "name",
          label: "الاسم",
          type: InputType.TEXT,
          placeholder: "أدخل اسم الخدمة",
        },
        {
          name: "description",
          label: "الوصف",
          type: InputType.TEXTAREA,
          placeholder: "أدخل وصف الخدمة",
        },
      ]}
      onSuccess={onSuccess}
      onSubmit={createService}
    />
  );
}
