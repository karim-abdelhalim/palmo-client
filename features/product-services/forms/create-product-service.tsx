"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { CreateProductServiceSchema } from "../product-service.validation";
import { createProductService } from "../product-service.service";
import { useImageUpload } from "@/features/media/use-image-upload";
import { useServiceOptions } from "@/hooks/use-options";

export default function CreateProductServiceForm({
  onSuccess,
  productId,
}: {
  onSuccess?: () => void;
  productId: string;
}) {
  const resolveImageId = useImageUpload();
  const serviceSelect = useServiceOptions();

  return (
    <CustomForm
      storageKey="create-product-service-form"
      title="ربط خدمة بمنتج"
      description="اختار المنتج والخدمة وحدد التكلفة والسعر"
      submitText="إنشاء الربط"
      schema={CreateProductServiceSchema}
      inputs={[
        {
          name: "serviceId",
          label: "الخدمة",
          type: InputType.SELECT,
          placeholder: "اختار الخدمة",
          select: serviceSelect,
        },
        {
          name: "unitCost",
          label: "التكلفة",
          type: InputType.NUMBER,
          placeholder: "أدخل التكلفة",
        },
        {
          name: "unitPrice",
          label: "سعر البيع",
          type: InputType.NUMBER,
          placeholder: "أدخل سعر البيع",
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
        return createProductService({ ...values, imageId });
      }}
      onSuccess={onSuccess}
      defaultValues={{
        productId,
      }}
    />
  );
}
