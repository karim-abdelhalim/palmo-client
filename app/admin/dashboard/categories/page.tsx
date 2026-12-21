"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FolderTree, Pencil, Trash2 } from "lucide-react";

import { HeaderTableProps } from "@/components/table/header-table";

import { getCategories } from "@/features/category/category.service";
import { GetCategoriesDto } from "@/features/category/category.validation";
import CreateCategoryForm from "@/features/category/forms/create-category";
import UpdateCategoryForm from "@/features/category/forms/update-category";
import DeleteCategoryForm from "@/features/category/forms/delete-category";
import { type Category as CategoryType } from "@/features/category/category.types";
import { useDialogStore } from "@/store/dialog-store";
import { queryClient } from "@/lib/query-client";
import CustomTable, { DataTableProps } from "@/components/table/custom-table";
import CustomPopover from "@/components/custom-popover";
import DisplayImage from "@/components/display-image";
import ActiveBadge from "@/components/active-badge";

export default function CategoryPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { openDialog } = useDialogStore();

  const onSuccess = async () => {
    await queryClient.refetchQueries({
      queryKey: ["categories"],
    });
  };

  const [filters, setFilters] = useState<Pick<GetCategoriesDto, "isActive">>({
    isActive: undefined,
  });

  const { data, error, isLoading } = useQuery({
    queryKey: ["categories", search, page, filters],
    queryFn: () =>
      getCategories({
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
    title: "التصنيفات",
    desc: "إدارة التصنيفات",
    icon: <FolderTree />,
    header: {
      label: "إضافة تصنيف",
      children: <CreateCategoryForm onSuccess={onSuccess} />,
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

  const dataTable: DataTableProps<CategoryType> = {
    isLoading,
    setPage,
    columns: [
      {
        key: "image",
        label: "الصورة",
        disPlay: (row) => <DisplayImage {...row.image} />,
      },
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
        label: "تعديل التصنيف",
        onClick: (row) => {
          openDialog(
            <UpdateCategoryForm category={row} onSuccess={onSuccess} />,
          );
        },
      },
      {
        icon: <Trash2 />,
        label: "حذف التصنيف",
        onClick: (row) => {
          openDialog(
            <DeleteCategoryForm category={row} onSuccess={onSuccess} />,
          );
        },
      },
    ],
    rows: data?.items,
    pagination: data?.pagination,
    error,
  };

  return <CustomTable headerTable={headerTable} dataTable={dataTable} />;
}