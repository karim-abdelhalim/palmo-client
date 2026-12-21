"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";

import { UpdateCategorySchema } from "../category.validation";
import { updateCategory } from "../category.service";
import { Category } from "../category.types";
import { useImageUpload } from "@/features/media/use-image-upload";

interface UpdateCategoryFormProps {
  category: Category;
  onSuccess?: () => void;
}

export default function UpdateCategoryForm({
  category,
  onSuccess,
}: UpdateCategoryFormProps) {
  const resolveImageId = useImageUpload();

  return (
    <CustomForm
      storageKey="update-category-form"
      useStorage={false}
      title="تعديل التصنيف"
      description="قم بتعديل بيانات التصنيف أو صورته"
      submitText="حفظ التعديلات"
      schema={UpdateCategorySchema}
      defaultValues={{
        name: category.name,
        description: category.description,
      }}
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
          image: { deferUpload: true, previewUrl: category.image?.url },
        },
      ]}
      onSubmit={async ({ name, description, image }) => {
        // لو اتغيرت الصورة: ارفعها وانتظر الرد ثم مرّر imageId
        // (الباك إند بيمسح الصورة القديمة تلقائيًا)
        const imageId = await resolveImageId(image);
        return updateCategory(category.id, { name, description, imageId });
      }}
      onSuccess={onSuccess}
    />
  );
}
