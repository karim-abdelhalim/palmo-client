"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Eye, MessageCircle, Pencil, Phone, Trash2, Users } from "lucide-react";

import CustomTable, { DataTableProps } from "@/components/table/custom-table";
import { HeaderTableProps } from "@/components/table/header-table";

import { getCustomers } from "@/features/customer/customer.service";
import { GetCustomersDto } from "@/features/customer/customer.validation";
import CreateCustomerForm from "@/features/customer/forms/create-customer";
import UpdateCustomerForm from "@/features/customer/forms/update-customer";
import DeleteCustomerForm from "@/features/customer/forms/delete-customer";
import { type Customer as CustomerType } from "@/features/customer/customer.types";
import { useGovernorateOptions } from "@/hooks/use-options";
import { useDialogStore } from "@/store/dialog-store";
import { queryClient } from "@/lib/query-client";
import { useRouter } from "next/navigation";
import CustomPopover from "@/components/custom-popover";

export default function CustomerPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { openDialog } = useDialogStore();
  const router = useRouter();
  const governorateSelect = useGovernorateOptions();

  const onSuccess = async () => {
    await queryClient.refetchQueries({
      queryKey: ["customers"],
    });
  };

  const [filters, setFilters] = useState<
    Pick<GetCustomersDto, "governorateId">
  >({
    governorateId: undefined,
  });

  // Get Customers
  const { data, error, isLoading } = useQuery({
    queryKey: ["customers", search, page, filters],
    queryFn: () =>
      getCustomers({
        search,
        page,
        limit: 10,
        sortOrder: "desc",
        governorateId: filters.governorateId,
      }),
    placeholderData: (previousData) => previousData,
    select: (data) => data.data,
    retry: false,
    staleTime: Infinity,
  });

  const headerTable: HeaderTableProps = {
    title: "العملاء",
    desc: "إدارة العملاء",
    icon: <Users />,
    header: {
      label: "إضافة عميل",
      children: <CreateCustomerForm onSuccess={onSuccess} />,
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
          key: "governorateId",
          title: "المحافظة",
          values: governorateSelect.options,
        },
      ],
    },
  };

  const dataTable: DataTableProps<CustomerType> = {
    isLoading,
    setPage,
    columns: [
      {
        key: "name",
        label: "الاسم",
        disPlay: (row) => <CustomPopover>{row.name}</CustomPopover>,
      },
      {
        key: "phone",
        label: "رقم الهاتف",
        disPlay: (row) => <CustomPopover>{row.phone}</CustomPopover>,
      },
      {
        key: "address",
        label: "العنوان",
        disPlay: (row) => (
          <CustomPopover maxLength={25}>{row.address}</CustomPopover>
        ),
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
        label: "عرض العميل",
        onClick: (row) => {
          router.push(`/admin/dashboard/customers/${row.id}`);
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
        label: "تعديل العميل",
        onClick: (row) => {
          openDialog(
            <UpdateCustomerForm customer={row} onSuccess={onSuccess} />,
          );
        },
      },
      {
        icon: <Trash2 />,
        label: "حذف العميل",
        onClick: (row) => {
          openDialog(
            <DeleteCustomerForm customer={row} onSuccess={onSuccess} />,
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
