"use client";
import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { DeleteProductServiceSchema } from "../product-service.validation";
import z from "zod";
import { deleteProductService } from "../product-service.service";
import { ProductService } from "../product-service.types";

interface DeleteProductServiceFormProps {
  productService: ProductService;
  onSuccess?: () => void;
}

export default function DeleteProductServiceForm({
  productService,
  onSuccess,
}: DeleteProductServiceFormProps) {
  return (
    <CustomForm
      storageKey="delete-product-service-form"
      title="حذف خدمة المنتج"
      description="هل أنت متأكد من حذف ربط الخدمة بالمنتج؟ اكتب كلمة حذف للتأكيد."
      submitText="حذف الربط"
      schema={DeleteProductServiceSchema.extend({
        confirmation: z.string().refine((value) => value === "حذف", {
          message: "يجب كتابة كلمة حذف للتأكيد",
        }),
      })}
      defaultValues={{
        productServiceId: productService.id,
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
      onSubmit={() => deleteProductService(productService.id)}
      onSuccess={onSuccess}
    />
  );
}
