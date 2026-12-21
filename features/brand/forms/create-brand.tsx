"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { CreateBrandSchema } from "../brand.validation";
import { createBrand } from "../brand.service";
import { useImageUpload } from "@/features/media/use-image-upload";

export default function CreateBrandForm({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  const resolveImageId = useImageUpload();

  return (
    <CustomForm
      storageKey="create-brand-form"
      title="إضافة برند"
      description="أدخل اسم البرند واختر صورته"
      submitText="إنشاء البرند"
      schema={CreateBrandSchema}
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
          image: { deferUpload: true },
        },
      ]}
      onSubmit={async ({ name, image }) => {
        const imageId = await resolveImageId(image);
        return createBrand({ name, imageId });
      }}
      onSuccess={onSuccess}
    />
  );
}
