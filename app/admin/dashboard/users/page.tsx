"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Eye, MessageCircle, Pencil, Phone, Trash2, User } from "lucide-react";

import CustomTable, { DataTableProps } from "@/components/table/custom-table";
import { HeaderTableProps } from "@/components/table/header-table";

import { getUsers } from "@/features/user/user.service";
import { GetUsersDto } from "@/features/user/user.validation";
import CreateUserForm from "@/features/user/forms/create-user";
import { useDialogStore } from "@/store/dialog-store";
import DeleteUserForm from "@/features/user/forms/delete-user";
import UpdateUserForm from "@/features/user/forms/update-user";
import { queryClient } from "@/lib/query-client";
import { useRouter } from "next/navigation";
import { type User as UserType } from "@/features/user/user.types";
import CustomPopover from "@/components/custom-popover";
import ActiveBadge from "@/components/active-badge";

export default function UserPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { openDialog } = useDialogStore();
  const router = useRouter();

  const onSuccess = async () => {
    await queryClient.refetchQueries({
      queryKey: ["users"],
    });
  };

  const [filters, setFilters] = useState<
    Pick<GetUsersDto, "role" | "isActive">
  >({
    role: undefined,
    isActive: undefined,
  });

  // Get Users
  const { data, error, isLoading } = useQuery({
    queryKey: ["users", search, page, filters],
    queryFn: () =>
      getUsers({
        search,
        page,
        limit: 10,
        sortOrder: "desc",
        isActive: filters.isActive,
        role: filters.role,
      }),
    placeholderData: (previousData) => previousData,
    select: (data) => data.data,
    retry: false,
    staleTime: Infinity,
  });

  const headerTable: HeaderTableProps = {
    title: "المستخدمين",
    desc: "إدارة المستخدمين",
    icon: <User />,
    header: {
      label: "إضافة مستخدم",
      children: <CreateUserForm onSuccess={onSuccess} />,
      type: "form",
    },
    search: {
      value: search,
      onChange: (value) => {
        setSearch(value);
        setPage(1);
      },
    },
    filters: {
      filters,
      onChange: (key, value) => {
        setFilters((prev) => ({
          ...prev,
          [key]: value,
        }));
        setPage(1);
      },
      options: [
        {
          key: "isActive",
          title: "حالة الحساب",
          values: [
            { label: "نشط", value: "true" },
            { label: "غير نشط", value: "false" },
          ],
        },
        {
          key: "role",
          title: "الصلاحية",
          values: [
            { label: "مدير", value: "MANAGER" },
            { label: "موظف", value: "EMPLOYEE" },
          ],
        },
      ],
    },
  };

  const dataTable: DataTableProps<UserType> = {
    isLoading,
    setPage,
    columns: [
      {
        key: "name",
        label: "الاسم",
        disPlay: (row) => <CustomPopover>{row.name}</CustomPopover>,
      },
      {
        key: "email",
        label: "البريد الإلكتروني",
        disPlay: (row) => <CustomPopover>{row.email}</CustomPopover>,
      },
      {
        key: "phone",
        label: "رقم الهاتف",
        disPlay: (row) => <CustomPopover>{row.phone}</CustomPopover>,
      },
      {
        key: "role",
        label: "الصلاحية",
        disPlay: (row) => (row.role === "EMPLOYEE" ? "موظف" : "مدير"),
      },
      {
        key: "isActive",
        label: "الحالة",
        disPlay: (row) => <ActiveBadge isActive={row.isActive} />,
      },
      {
        key: "createdAt",
        label: "تاريخ الإنشاء",
        disPlay: (row) => (
          <CustomPopover
            maxLength={20}
            popoverTrigger={row.createdAt.split(" ")[0]}
          >
            {row.createdAt}
          </CustomPopover>
        ),
      },
    ],
    actions: [
      {
        icon: <Eye />,
        label: "عرض المستخدم",
        onClick: (row) => {
          router.push(`/admin/dashboard/users/${row.id}`);
        },
      },
      {
        icon: <Phone />,
        label: "اتصال",
        onClick: (row) => {
          window.location.href = `tel:${row.phone}`;
        },
      },
      {
        icon: <MessageCircle />,
        label: "واتساب",
        onClick: (row) => {
          window.open(
            `https://wa.me/2${row.phone}`,
            "_blank",
            "noopener,noreferrer",
          );
        },
      },
      {
        icon: <Pencil />,
        label: "تعديل المستخدم",
        onClick: (row) => {
          openDialog(<UpdateUserForm user={row} onSuccess={onSuccess} />);
        },
      },
      {
        icon: <Trash2 />,
        label: "حذف المستخدم",
        onClick: (row) => {
          openDialog(<DeleteUserForm user={row} onSuccess={onSuccess} />);
        },
      },
    ],
    rows: data?.users,
    pagination: data?.pagination,
    error,
  };

  return <CustomTable headerTable={headerTable} dataTable={dataTable} />;
}
