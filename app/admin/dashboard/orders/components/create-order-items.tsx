"use client";

import CustomTable, { CustomTableProps } from "@/components/table/custom-table";
import { Button } from "@/components/ui/button";
import { getCatalogs } from "@/features/catalog/catalog.service";
import { Catalog } from "@/features/catalog/catalog.types";
import { CreateOrderItemDto } from "@/features/order/order.validation";
import { useQuery } from "@tanstack/react-query";
import { PackagePlus, X } from "lucide-react";
import { useState } from "react";
import CustomPopover from "@/components/custom-popover";
import { useDialogStore } from "@/store/dialog-store";
import CreateOrderForm from "@/features/order/forms/create-order";
import CreateOrderItem from "./create-order-item";
import DisplayOrderItemServices from "./display-order-item-services";
import CustomSearch, { CustomSearchProps } from "@/components/custom-command";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface SelectedItem {
  id: string;
  catalog: Catalog;
  orderItem: CreateOrderItemDto;
}

export default function CreateOrderItems({
  customer,
}: {
  customer?: { id: string; name: string; phone: string };
}) {
  const [search, setSearch] = useState("");
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);
  const [open, setOpen] = useState(false);
  const { openDialog } = useDialogStore();

  const { isLoading, data: catalogs = [] } = useQuery({
    queryKey: ["catalogs", search],
    enabled: !!search,
    select: (data) => data.data.items,
    staleTime: Infinity,
    retry: false,
    queryFn: () =>
      getCatalogs({
        limit: 10,
        page: 1,
        isActive: true,
        sortOrder: "desc",
        search,
      }),
  });

  const confirmOrder = () => {
    openDialog(
      <CreateOrderForm
        orderItems={selectedItems.map((s) => s.orderItem)}
        identifierCustomer={customer?.id}
        setOpen={setOpen}
      />,
    );
  };

  const configCustomSearch: CustomSearchProps<Catalog> = {
    getTitle: (row) => row.productName,
    getSubtitle: (row) => row.name,
    getImage: (row) => row.image,
    onSelect: (item) => handleAddItem(item),
    search,
    setSearch,
    isLoading,
    data: catalogs,
  };

  const handleAddItem = (catalog: Catalog) => {
    const onSubmit = (orderItem: CreateOrderItemDto) => {
      setSelectedItems((prev) => [
        ...prev,
        {
          orderItem,
          catalog,
          id: catalog.id,
        },
      ]);

      setSearch("");
    };
    openDialog(<CreateOrderItem onSubmit={onSubmit} catalog={catalog} />);
  };

  const getRowCalculations = (row: SelectedItem) => {
    const totalProducts = row.catalog.unitPrice * row.orderItem.quantity;

    const services = (row.orderItem.orderItemServices ?? [])
      .map((s) => {
        const service = row.catalog.product.productService.find(
          (ps) => ps.id === s.productServiceId,
        );

        if (!service) return null;

        const unitPrice = service.unitPrice;
        const totalPrice = s.quantity * unitPrice;

        return {
          id: service.id,
          serviceName: service.service.name,
          unitPrice,
          quantity: s.quantity,
          details: s.details,
          totalPrice,
        };
      })
      .filter((service) => service !== null);

    const totalServices = services.reduce(
      (sum, service) => sum + service.totalPrice,
      0,
    );

    return {
      totalProducts,
      services,
      totalServices,
      total: totalProducts + totalServices,
    };
  };

  const orderCalculations = selectedItems.reduce(
    (acc, item) => {
      const row = getRowCalculations(item);

      return {
        totalProducts: acc.totalProducts + row.totalProducts,
        totalServices: acc.totalServices + row.totalServices,
        total: acc.total + row.total,
      };
    },
    {
      totalProducts: 0,
      totalServices: 0,
      total: 0,
    },
  );

  const configCustomTable: CustomTableProps<SelectedItem> = {
    headerTable: {
      icon: <PackagePlus />,
      title: "منتجات الطلب",
      desc: "إضافة وتعديل وحذف المنتجات والخدمات المرتبطة بالطلب.",
      header: {
        type: "children",
        children: (
          <Button onClick={confirmOrder} disabled={selectedItems.length < 1}>
            تأكيد الأوردر
          </Button>
        ),
      },
    },

    dataTable: {
      rows: selectedItems,

      columns: [
        {
          label: "المنتج",
          key: "catalog",
          disPlay: (row) => (
            <CustomPopover>{row.catalog.product.name}</CustomPopover>
          ),
        },
        {
          label: "اللون / النوع",
          disPlay: (row) => <CustomPopover>{row.catalog.name}</CustomPopover>,
        },
        {
          label: "الكمية",
          disPlay: (row) => row.orderItem.quantity,
        },
        {
          label: "سعر الوحدة",
          disPlay: (row) => `${row.catalog.unitPrice} ج.م`,
        },
        {
          label: "إجمالي المنتجات",
          disPlay: (row) => `${getRowCalculations(row).totalProducts} ج.م`,
        },
        {
          label: "الخدمات",
          disPlay: (row) => (
            <DisplayOrderItemServices
              services={getRowCalculations(row).services}
            />
          ),
        },
        {
          label: "إجمالي الخدمة",
          disPlay: (row) => `${getRowCalculations(row).totalServices} ج.م`,
        },
        {
          label: "الإجمالي",
          disPlay: (row) => (
            <span className="font-semibold">
              {getRowCalculations(row).total} ج.م
            </span>
          ),
        },
      ],
    },

    footerTable: (
      <div className="flex items-center justify-between border-t pt-2 font-bold">
        <span>إجمالي الطلب</span>
        <span>{orderCalculations.total} ج.م</span>
      </div>
    ),
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>طلب جديد</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="max-w-fit">
        <DialogHeader>
          <DialogClose asChild className="w-fit ms-auto">
            <Button variant="outline">
              <X />
            </Button>
          </DialogClose>
          <DialogTitle>إنشاء طلب جديد</DialogTitle>
          <DialogDescription>
            {customer?.name
              ? `إنشاء طلب جديد للعميل ${customer.name} أضف المنتجات والخدمات المطلوبة.`
              : "أضف بيانات العميل والمنتجات والخدمات لإنشاء طلب جديد."}
          </DialogDescription>
        </DialogHeader>
        <CustomSearch {...configCustomSearch} />
        <CustomTable {...configCustomTable} />
      </DialogContent>
    </Dialog>
  );
}
