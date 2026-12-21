"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { ForgotPasswordSchema } from "@/features/auth/auth.validation";
import { forgotPassword } from "@/features/auth/auth.service";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ForgotPasswordForm() {
  const router = useRouter();

  return (
    <CustomForm
      storageKey="forgot-password-form"
      useStorage={false}
      title="نسيت كلمة المرور؟"
      description="أدخل بريدك الإلكتروني لإرسال رمز إعادة تعيين كلمة المرور"
      submitText="إرسال رمز التحقق"
      schema={ForgotPasswordSchema}
      cardAction={
        <Button variant={"link"} asChild>
          <Link href={"/admin/auth/login"}>العودة إلى تسجيل الدخول</Link>
        </Button>
      }
      inputs={[
        {
          name: "email",
          label: "البريد الإلكتروني",
          type: InputType.EMAIL,
          placeholder: "أدخل بريدك الإلكتروني",
        },
      ]}
      onSubmit={forgotPassword}
      onSuccess={(data) => {
        toast.warning(data.message);
        router.push("/admin/auth/login");
      }}
    />
  );
}
