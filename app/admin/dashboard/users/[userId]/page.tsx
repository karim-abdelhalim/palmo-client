"use client";

import LoadingDetails from "@/components/loading-details";
import { getUser } from "@/features/user/user.service";
import handleApiError from "@/lib/handle-api-error";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useEffect } from "react";

export default function UserDetails() {
  const { userId } = useParams<{ userId: string }>();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["users", userId],
    queryFn: () => getUser(userId),
    select: (response) => response.data,
    enabled: !!userId,
    staleTime: Infinity,
    retry: false,
  });

  useEffect(() => {
    if (isError) {
      handleApiError(error, "حدث خطأ أثناء جلب بيانات المستخدم.");
    }
  }, [isError, error]);

  if (isLoading) return <LoadingDetails />;

  if (isError) return null;

  if (!data) {
    return <div className="text-center">لا توجد بيانات للمستخدم</div>;
  }

  return <section className="p-4"></section>;
}