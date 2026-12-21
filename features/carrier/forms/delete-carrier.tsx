"use client";
import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { DeleteCarrierSchema } from "../carrier.validation";
import z from "zod";
import { deleteCarrier } from "../carrier.service";
import { Carrier } from "../carrier.types";

interface DeleteCarrierFormProps {
  carrier: Carrier;
  onSuccess?: () => void;
}

export default function DeleteCarrierForm({
  carrier,
  onSuccess,
}: DeleteCarrierFormProps) {
  return (
    <CustomForm
      storageKey="delete-carrier-form"
      title="حذف شركة الشحن"
      description={`هل أنت متأكد من حذف شركة الشحن ${carrier.name}؟ اكتب كلمة حذف للتأكيد.`}
      submitText="حذف شركة الشحن"
      schema={DeleteCarrierSchema.extend({
        confirmation: z.string().refine((value) => value === "حذف", {
          message: "يجب كتابة كلمة حذف للتأكيد",
        }),
      })}
      defaultValues={{
        carrierId: carrier.id,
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
      onSubmit={() => deleteCarrier(carrier.id)}
      onSuccess={onSuccess}
    />
  );
}
