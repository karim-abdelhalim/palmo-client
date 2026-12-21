"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";

import { UpdateProductSchema } from "../product.validation";
import { updateProduct } from "../product.service";
import { Product } from "../product.types";
import { useBrandOptions, useCategoryOptions } from "@/hooks/use-options";

interface UpdateProductFormProps {
  product: Product;
  onSuccess?: () => void;
}

export default function UpdateProductForm({
  product,
  onSuccess,
}: UpdateProductFormProps) {
  const brandSelect = useBrandOptions();
  const categorySelect = useCategoryOptions();

  return (
    <CustomForm
      storageKey="update-product-form"
      useStorage={false}
      title="تعديل المنتج"
      description="قم بتعديل بيانات المنتج"
      submitText="حفظ التعديلات"
      schema={UpdateProductSchema}
      defaultValues={{
        name: product.name,
        brandId: product.brandId ?? undefined,
        categoryId: product.categoryId ?? undefined,
        featured: product.featured ?? "",
        rating: product.rating,
        isActive: product.isActive,
      }}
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
          label: "المميزات",
          type: InputType.TEXTAREA,
          placeholder: "أدخل مميزات المنتج",
        },
        {
          name: "rating",
          label: "التقييم",
          type: InputType.NUMBER,
          placeholder: "أدخل التقييم",
        },
        {
          name: "isActive",
          label: "حالة النشاط",
          type: InputType.SWITCH,
        },
      ]}
      onSubmit={({ featured, ...values }) =>
        updateProduct(product.id, {
          ...values,
          featured: featured || undefined,
        })
      }
      onSuccess={onSuccess}
    />
  );
}
