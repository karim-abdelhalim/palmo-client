"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { CreateCatalogSchema } from "../catalog.validation";
import { createCatalog } from "../catalog.service";
import { useImageUpload } from "@/features/media/use-image-upload";
import { generateBarcode } from "@/lib/utils";

export default function CreateCatalogForm({
  onSuccess,
  productId,
}: {
  onSuccess?: () => void;
  productId: string;
}) {
  const resolveImageId = useImageUpload();

  return (
    <CustomForm
      storageKey="create-catalog-form"
      title="إضافة كتالوج"
      description="أدخل بيانات الكتالوج الجديد"
      submitText="إنشاء الكتالوج"
      schema={CreateCatalogSchema}
      defaultValues={{
        lowStockThreshold: 5,
        productId,
        barcode: generateBarcode(),
        stock: 1000,
      }}
      inputs={[
        {
          name: "name",
          label: "الاسم",
          type: InputType.TEXT,
          placeholder: "أدخل اسم الكتالوج",
        },
        {
          name: "barcode",
          label: "الباركود",
          type: InputType.TEXT,
          placeholder: "أدخل الباركود",
        },
        {
          name: "unitPrice",
          label: "سعر البيع",
          type: InputType.NUMBER,
          placeholder: "أدخل سعر البيع",
        },
        {
          name: "compareAtPrice",
          label: "السعر قبل الخصم (اختياري)",
          type: InputType.NUMBER,
          placeholder: "أدخل السعر قبل الخصم",
        },
        {
          name: "unitCost",
          label: "التكلفة",
          type: InputType.NUMBER,
          placeholder: "أدخل تكلفة الوحدة",
        },
        {
          name: "stock",
          label: "المخزون",
          type: InputType.NUMBER,
          placeholder: "أدخل الكمية المتاحة",
        },
        {
          name: "lowStockThreshold",
          label: "حد تنبيه المخزون",
          type: InputType.NUMBER,
          placeholder: "أدخل حد التنبيه",
        },
        {
          name: "image",
          label: "الصورة",
          type: InputType.IMAGE,
          image: { deferUpload: true },
        },
      ]}
      onSubmit={async ({ image, ...values }) => {
        const imageId = await resolveImageId(image);
        return createCatalog({ ...values, imageId });
      }}
      onSuccess={onSuccess}
    />
  );
}
