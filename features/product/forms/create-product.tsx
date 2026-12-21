"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { CreateProductSchema } from "../product.validation";
import { createProduct } from "../product.service";
import { useBrandOptions, useCategoryOptions } from "@/hooks/use-options";

export default function CreateProductForm({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  const brandSelect = useBrandOptions();
  const categorySelect = useCategoryOptions();

  return (
    <CustomForm
      storageKey="create-product-form"
      title="إضافة منتج"
      description="أدخل بيانات المنتج الجديد"
      submitText="إنشاء المنتج"
      schema={CreateProductSchema}
      inputs={[
        {
          name: "name",
          label: "الاسم",
          type: InputType.TEXT,
          placeholder: "أدخل اسم المنتج",
        },
        {
          name: "brandId",
          label: "البرند",
          type: InputType.SELECT,
          placeholder: "اختار البرند",
          select: brandSelect,
        },
        {
          name: "categoryId",
          label: "التصنيف",
          type: InputType.SELECT,
          placeholder: "اختار التصنيف",
          select: categorySelect,
        },
        {
          name: "featured",
          label: "المميزات (اختياري)",
          type: InputType.TEXTAREA,
          placeholder: "أدخل مميزات المنتج",
        },
        {
          name: "rating",
          label: "التقييم (اختياري)",
          type: InputType.NUMBER,
          placeholder: "أدخل التقييم",
        },
      ]}
      onSubmit={({ featured, ...values }) =>
        createProduct({ ...values, featured: featured || undefined })
      }
      onSuccess={onSuccess}
    />
  );
}
