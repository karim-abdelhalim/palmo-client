"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";

import { UpdateBrandSchema } from "../brand.validation";
import { updateBrand } from "../brand.service";
import { Brand } from "../brand.types";
import { useImageUpload } from "@/features/media/use-image-upload";

interface UpdateBrandFormProps {
  brand: Brand;
  onSuccess?: () => void;
}

export default function UpdateBrandForm({
  brand,
  onSuccess,
}: UpdateBrandFormProps) {
  const resolveImageId = useImageUpload();

  return (
    <CustomForm
      storageKey="update-brand-form"
      useStorage={false}
      title="تعديل البرند"
      description="قم بتعديل اسم البرند أو صورته"
      submitText="حفظ التعديلات"
      schema={UpdateBrandSchema}
      defaultValues={{
        name: brand.name,
      }}
      inputs={[
        {
          name: "name",
          label: "الاسم",
          type: InputType.TEXT,
          placeholder: "أدخل اسم البرند",
        },
        {
          name: "image",
          label: "الصورة",
          type: InputType.IMAGE,
          image: { deferUpload: true, previewUrl: brand.image?.url },
        },
      ]}
      onSubmit={async ({ name, image }) => {
        const imageId = await resolveImageId(image);
        return updateBrand(brand.id, { name, imageId });
      }}
      onSuccess={onSuccess}
    />
  );
}
