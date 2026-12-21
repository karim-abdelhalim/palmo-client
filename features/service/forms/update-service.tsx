"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";

import { UpdateServiceSchema } from "../service.validation";
import { updateService } from "../service.service";
import { Service } from "../service.types";

interface UpdateServiceFormProps {
  service: Service;
  onSuccess?: () => void;
}

export default function UpdateServiceForm({
  service,
  onSuccess,
}: UpdateServiceFormProps) {
  return (
    <CustomForm
      storageKey="update-service-form"
      useStorage={false}
      title="تعديل الخدمة"
      description="قم بتعديل بيانات الخدمة"
      submitText="حفظ التعديلات"
      schema={UpdateServiceSchema}
      defaultValues={{
        name: service.name,
        description: service.description,
        isActive: service.isActive,
      }}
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
        {
          name: "isActive",
          label: "حالة النشاط",
          type: InputType.SWITCH,
        },
      ]}
      onSubmit={(values) => updateService(service.id, values)}
      onSuccess={onSuccess}
    />
  );
}
