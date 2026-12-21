import ResetPasswordForm from "@/features/auth/forms/reset-password-form";

type Props = {
  searchParams: Promise<{
    userId?: string;
    code?: string;
  }>;
};

export default async function ResetPasswordPage({ searchParams }: Props) {
  const { userId, code } = await searchParams;

  if (!userId || !code) {
    return <p>رابط إعادة تعيين كلمة المرور غير صالح.</p>;
  }

  return <ResetPasswordForm code={code} userId={userId} />;
}