"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Pencil, Trash2, Wrench } from "lucide-react";

import CustomTable, { DataTableProps } from "@/components/table/custom-table";

import { HeaderTableProps } from "@/components/table/header-table";

import { getServices } from "@/features/service/service.service";
import { GetServicesDto } from "@/features/service/service.validation";
import CreateServiceForm from "@/features/service/forms/create-service";
import UpdateServiceForm from "@/features/service/forms/update-service";
import DeleteServiceForm from "@/features/service/forms/delete-service";
import { type Service as ServiceType } from "@/features/service/service.types";
import { useDialogStore } from "@/store/dialog-store";
import { queryClient } from "@/lib/query-client";
import CustomPopover from "@/components/custom-popover";
import ActiveBadge from "@/components/active-badge";

export default function ServicePage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { openDialog } = useDialogStore();

  const onSuccess = async () => {
    await queryClient.refetchQueries({
      queryKey: ["services"],
    });
  };

  const [filters, setFilters] = useState<Pick<GetServicesDto, "isActive">>({
    isActive: undefined,
  });

  // Get Services
  const { data, error, isLoading } = useQuery({
    queryKey: ["services", search, page, filters],
    queryFn: () =>
      getServices({
        search,
        page,
        limit: 10,
        sortOrder: "desc",
        isActive: filters.isActive,
      }),
    placeholderData: (previousData) => previousData,
    select: (data) => data.data,
    retry: false,
    staleTime: Infinity,
  });

  const headerTable: HeaderTableProps = {
    title: "الخدمات",
    desc: "إدارة الخدمات",
    icon: <Wrench />,
    header: {
      label: "إضافة خدمة",
      children: <CreateServiceForm onSuccess={onSuccess} />,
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
          title: "الحالة",
          values: [
            { label: "نشط", value: "true" },
            { label: "غير نشط", value: "false" },
          ],
        },
      ],
    },
  };

  const dataTable: DataTableProps<ServiceType> = {
    isLoading,
    setPage,
    columns: [
      {
        key: "name",
        label: "الاسم",
        disPlay: (row) => <CustomPopover>{row.name}</CustomPopover>,
      },
      {
        key: "description",
        label: "الوصف",
        disPlay: (row) => (
          <CustomPopover maxLength={25}>{row.description}</CustomPopover>
        ),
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
        icon: <Pencil />,
        label: "تعديل الخدمة",
        onClick: (row) => {
          openDialog(<UpdateServiceForm service={row} onSuccess={onSuccess} />);
        },
      },
      {
        icon: <Trash2 />,
        label: "حذف الخدمة",
        onClick: (row) => {
          openDialog(<DeleteServiceForm service={row} onSuccess={onSuccess} />);
        },
      },
    ],
    rows: data?.items,
    pagination: data?.pagination,
    error,
  };

  return <CustomTable headerTable={headerTable} dataTable={dataTable} />;
}
