"use client";
import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";

import { UpdateUserSchema } from "../user.validation";
import { updateUser } from "../user.service";
import { Role, User } from "../user.types";

interface UpdateUserFormProps {
  user: User;
  onSuccess?: () => void;
}

export default function UpdateUserForm({
  user,
  onSuccess,
}: UpdateUserFormProps) {
  return (
    <CustomForm
      storageKey="update-user-form"
      useStorage={false}
      title="تعديل المستخدم"
      description="قم بتعديل بيانات المستخدم"
      submitText="حفظ التعديلات"
      schema={UpdateUserSchema}
      defaultValues={{
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isActive: user.isActive,
      }}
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
          placeholder: "أدخل البريد الإلكتروني",
        },
        {
          name: "phone",
          label: "رقم الهاتف",
          type: InputType.TEXT,
          placeholder: "أدخل رقم الهاتف",
        },
        {
          name: "isActive",
          label: "حالة النشاط",
          type: InputType.SWITCH,
        },
        {
          name: "role",
          label: "صلاحية المستخدم",
          type: InputType.SELECT,
          placeholder: "اختار صلاحية المستخدم",
          select: {
            options: [
              { label: "مدير", value: Role.MANAGER },
              { label: "موظف", value: Role.EMPLOYEE },
            ],
          },
        },
      ]}
      onSubmit={(values) => updateUser(user.id, values)}
      onSuccess={onSuccess}
    />
  );
}
