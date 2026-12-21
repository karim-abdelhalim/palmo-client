"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { CreateUserSchema } from "../user.validation";
import { createUser } from "../user.service";

export default function CreateUserForm({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  return (
    <CustomForm
      storageKey="create-user-form"
      title="إضافة مستخدم"
      description="أدخل بيانات المستخدم الجديد"
      submitText="إنشاء المستخدم"
      schema={CreateUserSchema}
      inputs={[
        {
          name: "name",
          label: "الاسم",
          type: InputType.TEXT,
          placeholder: "أدخل الاسم",
        },
        {
          name: "email",
          label: "البريد الإلكتروني",
          type: InputType.EMAIL,
          placeholder: "example@email.com",
        },
        {
          name: "phone",
          label: "رقم الهاتف",
          type: InputType.TEXT,
          placeholder: "أدخل رقم الهاتف",
        },
        {
          name: "password",
          label: "كلمة المرور",
          type: InputType.PASSWORD,
          placeholder: "أدخل كلمة المرور",
        },
      ]}
      onSuccess={onSuccess}
      onSubmit={createUser}
    />
  );
}
