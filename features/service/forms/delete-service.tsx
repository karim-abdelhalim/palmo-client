"use client";
import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { DeleteServiceSchema } from "../service.validation";
import z from "zod";
import { deleteService } from "../service.service";
import { Service } from "../service.types";

interface DeleteServiceFormProps {
  service: Service;
  onSuccess?: () => void;
}

export default function DeleteServiceForm({
  service,
  onSuccess,
}: DeleteServiceFormProps) {
  return (
    <CustomForm
      storageKey="delete-service-form"
      title="حذف الخدمة"
      description={`هل أنت متأكد من حذف الخدمة ${service.name}؟ اكتب كلمة حذف للتأكيد.`}
      submitText="حذف الخدمة"
      schema={DeleteServiceSchema.extend({
        confirmation: z.string().refine((value) => value === "حذف", {
          message: "يجب كتابة كلمة حذف للتأكيد",
        }),
      })}
      defaultValues={{
        serviceId: service.id,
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
      onSubmit={() => deleteService(service.id)}
      onSuccess={onSuccess}
    />
  );
}
