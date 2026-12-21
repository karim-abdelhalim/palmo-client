"use client";
import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { DeleteCatalogSchema } from "../catalog.validation";
import z from "zod";
import { deleteCatalog } from "../catalog.service";
import { Catalog } from "../catalog.types";

interface DeleteCatalogFormProps {
  catalog: Catalog;
  onSuccess?: () => void;
}

export default function DeleteCatalogForm({
  catalog,
  onSuccess,
}: DeleteCatalogFormProps) {
  return (
    <CustomForm
      storageKey="delete-catalo-form"
      title="حذف الكتالوج"
      description={`هل أنت متأكد من حذف الكتالوج ${catalog.name}؟ اكتب كلمة حذف للتأكيد.`}
      submitText="حذف الكتالوج"
      schema={DeleteCatalogSchema.extend({
        confirmation: z.string().refine((value) => value === "حذف", {
          message: "يجب كتابة كلمة حذف للتأكيد",
        }),
      })}
      defaultValues={{
        catalogId: catalog.id,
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
      onSubmit={() => deleteCatalog(catalog.id)}
      onSuccess={onSuccess}
    />
  );
}
