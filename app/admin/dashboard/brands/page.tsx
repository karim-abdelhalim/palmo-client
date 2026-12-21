"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Pencil, Tag, Trash2 } from "lucide-react";

import { HeaderTableProps } from "@/components/table/header-table";

import { getBrands } from "@/features/brand/brand.service";
import { GetBrandsDto } from "@/features/brand/brand.validation";
import CreateBrandForm from "@/features/brand/forms/create-brand";
import UpdateBrandForm from "@/features/brand/forms/update-brand";
import DeleteBrandForm from "@/features/brand/forms/delete-brand";
import { type Brand as BrandType } from "@/features/brand/brand.types";
import { useDialogStore } from "@/store/dialog-store";
import { queryClient } from "@/lib/query-client";
import CustomTable, { DataTableProps } from "@/components/table/custom-table";
import CustomPopover from "@/components/custom-popover";
import DisplayImage from "@/components/display-image";
import ActiveBadge from "@/components/active-badge";

export default function BrandPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { openDialog } = useDialogStore();

  const onSuccess = async () => {
    await queryClient.refetchQueries({
      queryKey: ["brands"],
    });
  };

  const [filters, setFilters] = useState<Pick<GetBrandsDto, "isActive">>({
    isActive: undefined,
  });

  // Get Brands
  const { data, error, isLoading } = useQuery({
    queryKey: ["brands", search, page, filters],
    queryFn: () =>
      getBrands({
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
    title: "البرندات",
    desc: "إدارة البرندات",
    icon: <Tag />,
    header: {
      label: "إضافة برند",
      children: <CreateBrandForm onSuccess={onSuccess} />,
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

  const dataTable: DataTableProps<BrandType> = {
    isLoading,
    setPage,
    columns: [
      {
        key: "image",
        label: "الصوره",
        disPlay: (row) => <DisplayImage {...row.image} />,
      },
      {
        key: "name",
        label: "الاسم",
        disPlay: (row) => <CustomPopover>{row.name}</CustomPopover>,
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
        label: "تعديل البرند",
        onClick: (row) => {
          openDialog(<UpdateBrandForm brand={row} onSuccess={onSuccess} />);
        },
      },
      {
        icon: <Trash2 />,
        label: "حذف البرند",
        onClick: (row) => {
          openDialog(<DeleteBrandForm brand={row} onSuccess={onSuccess} />);
        },
      },
    ],
    rows: data?.items,
    pagination: data?.pagination,
    error,
  };

  return <CustomTable headerTable={headerTable} dataTable={dataTable} />;
}
