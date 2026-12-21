"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";

import { UpdateProductServiceSchema } from "../product-service.validation";
import { updateProductService } from "../product-service.service";
import { ProductService } from "../product-service.types";
import { useImageUpload } from "@/features/media/use-image-upload";

interface UpdateProductServiceFormProps {
  productService: ProductService;
  onSuccess?: () => void;
}

export default function UpdateProductServiceForm({
  productService,
  onSuccess,
}: UpdateProductServiceFormProps) {
  const resolveImageId = useImageUpload();

  return (
    <CustomForm
      storageKey="update-product-service-form"
      useStorage={false}
      title="تعديل خدمة المنتج"
      description="قم بتعديل التكلفة أو السعر أو الصورة"
      submitText="حفظ التعديلات"
      schema={UpdateProductServiceSchema}
      defaultValues={{
        unitCost: productService.unitCost,
        unitPrice: productService.unitPrice,
        isActive: productService.isActive,
      }}
      inputs={[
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
          name: "isActive",
          label: "حالة النشاط",
          type: InputType.SWITCH,
        },
        {
          name: "image",
          label: "الصورة",
          type: InputType.IMAGE,
          image: { deferUpload: true, previewUrl: productService.image?.url },
        },
      ]}
      onSubmit={async ({ image, ...values }) => {
        const imageId = await resolveImageId(image);
        return updateProductService(productService.id, { ...values, imageId });
      }}
      onSuccess={onSuccess}
    />
  );
}
