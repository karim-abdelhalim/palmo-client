"use client";

import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { RegisterSchema } from "@/features/auth/auth.validation";
import { register } from "@/features/auth/auth.service";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function RegisterForm() {
  const router = useRouter();

  return (
    <CustomForm
      storageKey="register-form"
      useStorage={false}
      title="إنشاء حساب جديد"
      description="أدخل بياناتك لإنشاء حساب جديد"
      submitText="إنشاء الحساب"
      schema={RegisterSchema}
      cardAction={
        <Button variant={"link"} asChild>
          <Link href={"/admin/auth/login"}>تسجيل الدخول</Link>
        </Button>
      }
      inputs={[
        {
          name: "name",
          label: "الاسم",
          type: InputType.TEXT,
          placeholder: "أدخل اسمك",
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
      onSubmit={register}
      onSuccess={() => {
        router.push("/admin/auth/login");
      }}
    />
  );
}
