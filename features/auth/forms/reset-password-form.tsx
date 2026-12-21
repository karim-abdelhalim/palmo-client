"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { ResetPasswordSchema } from "@/features/auth/auth.validation";
import { resetPassword } from "@/features/auth/auth.service";
import { useRouter } from "next/navigation";

export default function ResetPasswordForm({
  userId,
  code,
}: {
  userId: string;
  code: string;
}) {
  const router = useRouter();

  return (
    <CustomForm
      storageKey="reset-password-form"
      useStorage={false}
      title="إعادة تعيين كلمة المرور"
      description="أدخل رمز التحقق وكلمة المرور الجديدة"
      submitText="تغيير كلمة المرور"
      schema={ResetPasswordSchema}
      inputs={[
        {
          name: "password",
          label: "كلمة المرور الجديدة",
          type: InputType.PASSWORD,
          placeholder: "أدخل كلمة المرور الجديدة",
        },
      ]}
      defaultValues={{
        userId,
        code,
      }}
      onSubmit={resetPassword}
      onSuccess={() => {
        router.push("/admin/auth/login");
      }}
    />
  );
}
