"use client";
import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { DeleteProductSchema } from "../product.validation";
import z from "zod";
import { deleteProduct } from "../product.service";
import { Product } from "../product.types";

interface DeleteProductFormProps {
  product: Product;
  onSuccess?: () => void;
}

export default function DeleteProductForm({
  product,
  onSuccess,
}: DeleteProductFormProps) {
  return (
    <CustomForm
      storageKey="delete-product-form"
      title="حذف المنتج"
      description={`هل أنت متأكد من حذف المنتج ${product.name}؟ اكتب كلمة حذف للتأكيد.`}
      submitText="حذف المنتج"
      schema={DeleteProductSchema.extend({
        confirmation: z.string().refine((value) => value === "حذف", {
          message: "يجب كتابة كلمة حذف للتأكيد",
        }),
      })}
      defaultValues={{
        productId: product.id,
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
      onSubmit={() => deleteProduct(product.id)}
      onSuccess={onSuccess}
    />
  );
}
