"use client";
import CustomDialog from "@/components/custom-dialog";
import { Spinner } from "@/components/ui/spinner";
import { getMe } from "@/features/auth/auth.service";
import { useAuthStore } from "@/store/auth-store";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AdminLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const { user, setUser, setCsrfToken, clearAuth } = useAuthStore();

  const [isLoading, setIsLoading] = useState(true);

  const isProtected = pathname.startsWith("/admin/dashboard");

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await getMe();
        const data = response.data;
        setUser(data.user);
        setCsrfToken(data.csrfToken);
      } catch {
        clearAuth();
      } finally {
        setIsLoading(false);
      }
    };
    checkAuth();
  }, [setUser, setCsrfToken, clearAuth]);

  useEffect(() => {
    if (isLoading) return;

    if (!user && isProtected) {
      router.replace("/admin/auth/login");
    }

    if (user && !isProtected) {
      router.replace("/admin/dashboard");
    }
  });

  const blocked = isLoading || (!user && isProtected) || (user && !isProtected);

  return (
    <>
      {blocked && (
        <div className="flex h-screen w-full items-center justify-center">
          <Spinner />
        </div>
      )}
      <div className={blocked ? "hidden" : "static"}>{children}</div>
      <CustomDialog />
    </>
  );
}