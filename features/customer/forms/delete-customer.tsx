"use client";
import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { DeleteCustomerSchema } from "../customer.validation";
import z from "zod";
import { deleteCustomer } from "../customer.service";
import { Customer } from "../customer.types";

interface DeleteCustomerFormProps {
  customer: Customer;
  onSuccess?: () => void;
}

export default function DeleteCustomerForm({
  customer,
  onSuccess,
}: DeleteCustomerFormProps) {
  return (
    <CustomForm
      storageKey="delete-customer-form"
      title="حذف العميل"
      description={`هل أنت متأكد من حذف العميل ${customer.name}؟ اكتب كلمة حذف للتأكيد.`}
      submitText="حذف العميل"
      schema={DeleteCustomerSchema.extend({
        confirmation: z.string().refine((value) => value === "حذف", {
          message: "يجب كتابة كلمة حذف للتأكيد",
        }),
      })}
      defaultValues={{
        customerId: customer.id,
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
      onSubmit={() => deleteCustomer(customer.id)}
      onSuccess={onSuccess}
    />
  );
}
