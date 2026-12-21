"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { LogoutSchema } from "@/features/auth/auth.validation";
import { logout } from "@/features/auth/auth.service";
import { useAuthStore } from "@/store/auth-store";
import { useRouter } from "next/navigation";
import { queryClient } from "@/lib/query-client";

export default function LogoutForm() {
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const router = useRouter();

  return (
    <CustomForm
      storageKey="logout-form"
      useStorage={false}
      title="تسجيل الخروج"
      description="يمكنك تسجيل الخروج من هذا الجهاز أو من جميع الأجهزة"
      submitText="تسجيل الخروج"
      schema={LogoutSchema}
      defaultValues={{
        allDevices: false,
      }}
      inputs={[
        {
          name: "allDevices",
          label: "تسجيل الخروج من جميع الأجهزة",
          type: InputType.SWITCH,
        },
      ]}
      onSubmit={logout}
      onSuccess={() => {
        clearAuth();
        queryClient.clear();
        router.replace("/admin/auth/login");
      }}
    />
  );
}
