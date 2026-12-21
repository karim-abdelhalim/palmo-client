"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { ChangePasswordSchema } from "@/features/auth/auth.validation";
import { changePassword } from "@/features/auth/auth.service";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { queryClient } from "@/lib/query-client";

export default function ChangePasswordForm() {
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const router = useRouter();

  return (
    <CustomForm
      storageKey="change-password-form"
      useStorage={false}
      title="تغيير كلمة المرور"
      description="أدخل كلمة المرور الحالية وكلمة المرور الجديدة"
      submitText="تغيير كلمة المرور"
      schema={ChangePasswordSchema}
      inputs={[
        {
          name: "currentPassword",
          label: "كلمة المرور الحالية",
          type: InputType.PASSWORD,
          placeholder: "أدخل كلمة المرور الحالية",
        },
        {
          name: "newPassword",
          label: "كلمة المرور الجديدة",
          type: InputType.PASSWORD,
          placeholder: "أدخل كلمة المرور الجديدة",
        },
      ]}
      onSubmit={changePassword}
      onSuccess={() => {
        clearAuth();
        queryClient.clear();
        router.replace("/admin/auth/login");
      }}
    />
  );
}
