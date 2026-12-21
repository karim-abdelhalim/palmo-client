"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";

import { UpdateCustomerSchema } from "../customer.validation";
import { updateCustomer } from "../customer.service";
import { Customer } from "../customer.types";
import { useGovernorateOptions } from "@/hooks/use-options";

interface UpdateCustomerFormProps {
  customer: Customer;
  onSuccess?: () => void;
}

export default function UpdateCustomerForm({
  customer,
  onSuccess,
}: UpdateCustomerFormProps) {
  const governorateOptions = useGovernorateOptions();

  return (
    <CustomForm
      storageKey="update-customer-form"
      useStorage={false}
      title="تعديل العميل"
      description="قم بتعديل بيانات العميل"
      submitText="حفظ التعديلات"
      schema={UpdateCustomerSchema}
      defaultValues={{
        name: customer.name,
        phone: customer.phone,
        address: customer.address,
        governorateId: customer.governorateId,
      }}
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
      onSubmit={(values) => updateCustomer(customer.id, values)}
      onSuccess={onSuccess}
    />
  );
}
