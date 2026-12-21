"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { CreateCategorySchema } from "../category.validation";
import { createCategory } from "../category.service";
import { useImageUpload } from "@/features/media/use-image-upload";

export default function CreateCategoryForm({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  const resolveImageId = useImageUpload();

  return (
    <CustomForm
      storageKey="create-category-form"
      title="إضافة تصنيف"
      description="أدخل بيانات التصنيف واختر صورته"
      submitText="إنشاء التصنيف"
      schema={CreateCategorySchema}
      inputs={[
        {
          name: "name",
          label: "الاسم",
          type: InputType.TEXT,
          placeholder: "أدخل اسم التصنيف",
        },
        {
          name: "description",
          label: "الوصف",
          type: InputType.TEXTAREA,
          placeholder: "أدخل وصف التصنيف",
        },
        {
          name: "image",
          label: "الصورة",
          type: InputType.IMAGE,
          image: { deferUpload: true },
        },
      ]}
      onSubmit={async ({ name, description, image }) => {
        const imageId = await resolveImageId(image);
        return createCategory({ name, description, imageId });
      }}
      onSuccess={onSuccess}
    />
  );
}
