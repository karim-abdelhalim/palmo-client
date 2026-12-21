"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MapPin, Pencil, Trash2 } from "lucide-react";

import CustomTable, {
  type DataTableProps,
} from "@/components/table/custom-table";
import { HeaderTableProps } from "@/components/table/header-table";

import type { Governorate } from "@/features/governorate/governorate.types";
import { getGovernorates } from "@/features/governorate/governorate.service";
import type { GetGovernoratesDto } from "@/features/governorate/governorate.validation";
import CreateGovernorateForm from "@/features/governorate/forms/create-governorate";
import UpdateGovernorateForm from "@/features/governorate/forms/update-governorate";
import DeleteGovernorateForm from "@/features/governorate/forms/delete-governorate";
import { useDialogStore } from "@/store/dialog-store";
import { queryClient } from "@/lib/query-client";
import CustomPopover from "@/components/custom-popover";
import ActiveBadge from "@/components/active-badge";

export default function GovernoratesPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { openDialog } = useDialogStore();

  const onSuccess = async () => {
    await queryClient.refetchQueries({
      queryKey: ["governorates"],
    });
  };

  const [filters, setFilters] = useState<Pick<GetGovernoratesDto, "isActive">>({
    isActive: undefined,
  });

  const { data, error, isLoading } = useQuery({
    queryKey: ["governorates", search, page, filters],
    queryFn: () =>
      getGovernorates({
        search,
        page,
        limit: 10,
        sortOrder: "desc",
        isActive: filters.isActive,
      }),
    placeholderData: (previousData) => previousData,
    select: (response) => response.data,
    retry: false,
    staleTime: Infinity,
  });

  const headerTable: HeaderTableProps = {
    title: "المحافظات",
    desc: "إدارة المحافظات وتكاليف الشحن",
    icon: <MapPin />,
    header: {
      label: "إضافة محافظة",
      children: <CreateGovernorateForm onSuccess={onSuccess} />,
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

  const dataTable: DataTableProps<Governorate> = {
    isLoading,
    setPage,
    columns: [
      {
        key: "name",
        label: "الاسم",
        disPlay: (row) => <CustomPopover>{row.name}</CustomPopover>,
      },
      {
        key: "customerShippingCost",
        label: "تكلفة الشحن للعميل",
        disPlay: (row) => `${row.customerShippingCost} ج.م`,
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
        label: "تعديل المحافظة",
        onClick: (row) => {
          openDialog(
            <UpdateGovernorateForm governorate={row} onSuccess={onSuccess} />,
          );
        },
      },
      {
        icon: <Trash2 />,
        label: "حذف المحافظة",
        onClick: (row) => {
          openDialog(
            <DeleteGovernorateForm governorate={row} onSuccess={onSuccess} />,
          );
        },
      },
    ],
    rows: data?.governorates,
    pagination: data?.pagination,
    error,
  };

  return <CustomTable headerTable={headerTable} dataTable={dataTable} />;
}