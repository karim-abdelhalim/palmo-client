"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Pencil, Trash2, Truck } from "lucide-react";

import { HeaderTableProps } from "@/components/table/header-table";

import { getCarriers } from "@/features/carrier/carrier.service";
import { GetCarriersDto } from "@/features/carrier/carrier.validation";
import CreateCarrierForm from "@/features/carrier/forms/create-carrier";
import UpdateCarrierForm from "@/features/carrier/forms/update-carrier";
import DeleteCarrierForm from "@/features/carrier/forms/delete-carrier";
import { type Carrier as CarrierType } from "@/features/carrier/carrier.types";
import { useDialogStore } from "@/store/dialog-store";
import { queryClient } from "@/lib/query-client";
import CustomTable, { DataTableProps } from "@/components/table/custom-table";
import CustomPopover from "@/components/custom-popover";
import ActiveBadge from "@/components/active-badge";

export default function CarrierPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { openDialog } = useDialogStore();

  const onSuccess = async () => {
    await queryClient.refetchQueries({
      queryKey: ["carriers"],
    });
  };

  const [filters, setFilters] = useState<Pick<GetCarriersDto, "isActive">>({
    isActive: undefined,
  });

  // Get Carriers
  const { data, error, isLoading } = useQuery({
    queryKey: ["carriers", search, page, filters],
    queryFn: () =>
      getCarriers({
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
    title: "شركات الشحن",
    desc: "إدارة شركات الشحن",
    icon: <Truck />,
    header: {
      label: "إضافة شركة شحن",
      children: <CreateCarrierForm onSuccess={onSuccess} />,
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

  const dataTable: DataTableProps<CarrierType> = {
    isLoading,
    setPage,
    columns: [
      {
        key: "name",
        label: "الاسم",
        disPlay: (row) => <CustomPopover>{row.name}</CustomPopover>,
      },
      {
        key: "trackingUrl",
        label: "رابط التتبع",
        disPlay: (row) => (
          <CustomPopover maxLength={25}>{row.trackingUrl}</CustomPopover>
        ),
      },
      {
        key: "returnShippingCost",
        label: "تكلفة شحن المرتجع",
        disPlay: (row) => `${row.returnShippingCost} ج.م`,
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
        label: "تعديل شركة الشحن",
        onClick: (row) => {
          openDialog(<UpdateCarrierForm carrier={row} onSuccess={onSuccess} />);
        },
      },
      {
        icon: <Trash2 />,
        label: "حذف شركة الشحن",
        onClick: (row) => {
          openDialog(<DeleteCarrierForm carrier={row} onSuccess={onSuccess} />);
        },
      },
    ],
    rows: data?.items,
    pagination: data?.pagination,
    error,
  };

  return <CustomTable headerTable={headerTable} dataTable={dataTable} />;
}
