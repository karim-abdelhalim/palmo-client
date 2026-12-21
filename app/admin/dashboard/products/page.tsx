"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Eye, Package, Pencil, Trash2 } from "lucide-react";

import CustomTable, { DataTableProps } from "@/components/table/custom-table";
import { HeaderTableProps } from "@/components/table/header-table";

import { getProducts } from "@/features/product/product.service";
import { GetProductsDto } from "@/features/product/product.validation";
import CreateProductForm from "@/features/product/forms/create-product";
import UpdateProductForm from "@/features/product/forms/update-product";
import DeleteProductForm from "@/features/product/forms/delete-product";
import { type Product as ProductType } from "@/features/product/product.types";
import { useDialogStore } from "@/store/dialog-store";
import { queryClient } from "@/lib/query-client";
import { useRouter } from "next/navigation";
import { useBrandOptions, useCategoryOptions } from "@/hooks/use-options";
import CustomPopover from "@/components/custom-popover";
import ActiveBadge from "@/components/active-badge";

export default function ProductPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { openDialog } = useDialogStore();
  const router = useRouter();
  const brandSelect = useBrandOptions();
  const categorySelect = useCategoryOptions();

  const onSuccess = async () => {
    await queryClient.refetchQueries({
      queryKey: ["products"],
    });
  };

  const [filters, setFilters] = useState<
    Pick<GetProductsDto, "isActive" | "brandId" | "categoryId">
  >({
    isActive: undefined,
    brandId: undefined,
    categoryId: undefined,
  });

  // Get Products
  const { data, error, isLoading } = useQuery({
    queryKey: ["products", search, page, filters],
    queryFn: () =>
      getProducts({
        search,
        page,
        limit: 10,
        sortOrder: "desc",
        isActive: filters.isActive,
        brandId: filters.brandId,
        categoryId: filters.categoryId,
      }),
    placeholderData: (previousData) => previousData,
    select: (data) => data.data,
    retry: false,
    staleTime: Infinity,
  });

  const headerTable: HeaderTableProps = {
    title: "المنتجات",
    desc: "إدارة المنتجات",
    icon: <Package />,
    header: {
      label: "إضافة منتج",
      children: <CreateProductForm onSuccess={onSuccess} />,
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
        {
          key: "brandId",
          title: "البرند",
          values: brandSelect.options,
        },
        {
          key: "categoryId",
          title: "التصنيف",
          values: categorySelect.options,
        },
      ],
    },
  };

  const dataTable: DataTableProps<ProductType> = {
    isLoading,
    setPage,
    columns: [
      {
        key: "name",
        label: "الاسم",
        disPlay: (row) => <CustomPopover>{row.name}</CustomPopover>,
      },
      {
        key: "rating",
        label: "التقييم",
        disPlay: (row) => `${row.rating} / 5`,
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
        label: "عرض المنتج",
        onClick: (row) => {
          router.push(`/admin/dashboard/products/${row.id}`);
        },
      },
      {
        icon: <Pencil />,
        label: "تعديل المنتج",
        onClick: (row) => {
          openDialog(<UpdateProductForm product={row} onSuccess={onSuccess} />);
        },
      },
      {
        icon: <Trash2 />,
        label: "حذف المنتج",
        onClick: (row) => {
          openDialog(<DeleteProductForm product={row} onSuccess={onSuccess} />);
        },
      },
    ],
    rows: data?.items,
    pagination: data?.pagination,
    error,
  };

  return <CustomTable headerTable={headerTable} dataTable={dataTable} />;
}
