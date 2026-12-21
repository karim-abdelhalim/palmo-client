"use client";
import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { DeleteBrandSchema } from "../brand.validation";
import z from "zod";
import { deleteBrand } from "../brand.service";
import { Brand } from "../brand.types";

interface DeleteBrandFormProps {
  brand: Brand;
  onSuccess?: () => void;
}

export default function DeleteBrandForm({
  brand,
  onSuccess,
}: DeleteBrandFormProps) {
  return (
    <CustomForm
      storageKey="delete-brand-form"
      title="حذف البرند"
      description={`هل أنت متأكد من حذف البرند ${brand.name}؟ اكتب كلمة حذف للتأكيد.`}
      submitText="حذف البرند"
      schema={DeleteBrandSchema.extend({
        confirmation: z.string().refine((value) => value === "حذف", {
          message: "يجب كتابة كلمة حذف للتأكيد",
        }),
      })}
      defaultValues={{
        brandId: brand.id,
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
      onSubmit={() => deleteBrand(brand.id)}
      onSuccess={onSuccess}
    />
  );
}
