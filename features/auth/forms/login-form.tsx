"use client";

import CustomForm from "@/components/form/custom-form";
import { LoginDto, LoginSchema } from "@/features/auth/auth.validation";
import { login } from "@/features/auth/auth.service";
import { InputType } from "@/components/form/custom-input";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function LoginForm({
  data,
}: {
  data: Omit<LoginDto, "identifier" | "password">;
}) {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const setCsrfToken = useAuthStore((state) => state.setCsrfToken);

  return (
    <CustomForm
      storageKey="login-form"
      useStorage={false}
      title="تسجيل الدخول"
      description="أدخل بياناتك لتسجيل الدخول إلى حسابك"
      submitText="تسجيل الدخول"
      schema={LoginSchema}
      cardAction={
        <Button variant={"link"} asChild>
          <Link href={"/admin/auth/register"}>تسجيل حساب جديد</Link>
        </Button>
      }
      inputs={[
        {
          name: "identifier",
          label: "البريد الإلكتروني أو رقم الهاتف",
          type: InputType.TEXT,
          placeholder: "أدخل البريد الإلكتروني أو رقم الهاتف",
        },
        {
          name: "password",
          label: "كلمة المرور",
          type: InputType.PASSWORD,
          placeholder: "أدخل كلمة المرور",
          link: {
            href: "/admin/auth/forgot-password",
            label: "هل نسيت كلمة السر؟",
          },
        },
      ]}
      onSubmit={async (values) => {
        return login({
          identifier: values.identifier,
          password: values.password,
          ...data,
        });
      }}
      onSuccess={(data) => {
        setUser(data.data.user);
        setCsrfToken(data.data.csrfToken);
        router.push("/admin/dashboard");
      }}
    />
  );
}
