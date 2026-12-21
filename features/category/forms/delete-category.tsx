"use client";
import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { DeleteCategorySchema } from "../category.validation";
import z from "zod";
import { deleteCategory } from "../category.service";
import { Category } from "../category.types";

interface DeleteCategoryFormProps {
  category: Category;
  onSuccess?: () => void;
}

export default function DeleteCategoryForm({
  category,
  onSuccess,
}: DeleteCategoryFormProps) {
  return (
    <CustomForm
      storageKey="delete-category-form"
      title="حذف التصنيف"
      description={`هل أنت متأكد من حذف التصنيف ${category.name}؟ اكتب كلمة حذف للتأكيد.`}
      submitText="حذف التصنيف"
      schema={DeleteCategorySchema.extend({
        confirmation: z.string().refine((value) => value === "حذف", {
          message: "يجب كتابة كلمة حذف للتأكيد",
        }),
      })}
      defaultValues={{
        categoryId: category.id,
        confirmation: "",
      }}
      inputs={[
        {
          name: "confirmation",
          label: "تأكيد الحذف",
          type: InputType.TEXT,
          placeholder: "اكتب حذف",
        },
      ]}
      onSubmit={() => deleteCategory(category.id)}
      onSuccess={onSuccess}
    />
  );
}
