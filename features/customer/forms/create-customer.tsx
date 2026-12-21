"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { CreateCustomerSchema } from "../customer.validation";
import { createCustomer } from "../customer.service";
import { useGovernorateOptions } from "@/hooks/use-options";

export default function CreateCustomerForm({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  const governorateOptions = useGovernorateOptions();

  return (
    <CustomForm
      storageKey="create-customer-form"
      title="إضافة عميل"
      description="أدخل بيانات العميل الجديد"
      submitText="إنشاء العميل"
      schema={CreateCustomerSchema}
      inputs={[
        {
          name: "name",
          label: "الاسم",
          type: InputType.TEXT,
          placeholder: "أدخل اسم العميل",
        },
        {
          name: "phone",
          label: "رقم الهاتف",
          type: InputType.TEXT,
          placeholder: "أدخل رقم الهاتف",
        },
        {
          name: "governorateId",
          label: "المحافظة",
          type: InputType.SELECT,
          placeholder: "اختار المحافظة",
          select: governorateOptions,
        },
        {
          name: "address",
          label: "العنوان",
          type: InputType.TEXT,
          placeholder: "أدخل العنوان",
        },
      ]}
      onSuccess={onSuccess}
      onSubmit={createCustomer}
    />
  );
}
