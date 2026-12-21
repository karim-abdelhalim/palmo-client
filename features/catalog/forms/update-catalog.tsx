"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";

import { UpdateCatalogSchema } from "../catalog.validation";
import { updateCatalog } from "../catalog.service";
import { Catalog } from "../catalog.types";
import { useImageUpload } from "@/features/media/use-image-upload";

interface UpdateCatalogFormProps {
  catalog: Catalog;
  onSuccess?: () => void;
}

export default function UpdateCatalogForm({
  catalog,
  onSuccess,
}: UpdateCatalogFormProps) {
  const resolveImageId = useImageUpload();

  return (
    <CustomForm
      storageKey="update-catalog-form"
      useStorage={false}
      title="تعديل الكتالوج"
      description="قم بتعديل بيانات الكتالوج"
      submitText="حفظ التعديلات"
      schema={UpdateCatalogSchema}
      defaultValues={{
        name: catalog.name,
        barcode: catalog.barcode,
        unitPrice: catalog.unitPrice,
        compareAtPrice: catalog.compareAtPrice ?? undefined,
        unitCost: catalog.unitCost,
        stock: catalog.stock,
        lowStockThreshold: catalog.lowStockThreshold,
        isActive: catalog.isActive,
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
          label: "السعر قبل الخصم",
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
          name: "isActive",
          label: "حالة النشاط",
          type: InputType.SWITCH,
        },
        {
          name: "image",
          label: "الصورة",
          type: InputType.IMAGE,
          image: { deferUpload: true, previewUrl: catalog.image?.url },
        },
      ]}
      onSubmit={async ({ image, ...values }) => {
        // لو اتغيرت الصورة: ارفعها وانتظر الرد ثم مرّر imageId
        // (الباك إند بيمسح الصورة القديمة تلقائيًا)
        const imageId = await resolveImageId(image);
        return updateCatalog(catalog.id, { ...values, imageId });
      }}
      onSuccess={onSuccess}
    />
  );
}
