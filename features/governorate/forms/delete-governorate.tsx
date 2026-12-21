"use client";

import { z } from "zod";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";

import { DeleteGovernorateSchema } from "../governorate.validation";
import { deleteGovernorate } from "../governorate.service";
import { Governorate } from "../governorate.types";

interface DeleteGovernorateFormProps {
  governorate: Governorate;
  onSuccess?: () => void;
}

export default function DeleteGovernorateForm({
  governorate,
  onSuccess,
}: DeleteGovernorateFormProps) {
  return (
    <CustomForm
      storageKey="delete-governorate-form"
      title="حذف المحافظة"
      description={`هل أنت متأكد من حذف ${governorate.name}؟ اكتب كلمة حذف للتأكيد.`}
      submitText="حذف المحافظة"
      schema={DeleteGovernorateSchema.extend({
        confirmation: z.string().refine((value) => value === "حذف", {
          message: "يجب كتابة كلمة حذف للتأكيد",
        }),
      })}
      defaultValues={{
        governorateId: governorate.id,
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
      onSubmit={() => deleteGovernorate(governorate.id)}
      onSuccess={onSuccess}
    />
  );
}
