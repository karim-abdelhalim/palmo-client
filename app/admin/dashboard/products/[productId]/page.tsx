"use client";
import ActiveBadge from "@/components/active-badge";
import DisplayArray, { DisplayArrayProps } from "@/components/display-array";
import DisplayImage from "@/components/display-image";
import InfoDisplay, { InfoDisplayProps } from "@/components/info-display";
import LoadingDetails from "@/components/loading-details";
import Rating from "@/components/rating";
import { Button } from "@/components/ui/button";
import { Catalog } from "@/features/catalog/catalog.types";
import CreateCatalogForm from "@/features/catalog/forms/create-catalog";
import DeleteCatalogForm from "@/features/catalog/forms/delete-catalog";
import UpdateCatalogForm from "@/features/catalog/forms/update-catalog";
import CreateProductServiceForm from "@/features/product-services/forms/create-product-service";
import DeleteProductServiceForm from "@/features/product-services/forms/delete-product-service";
import UpdateProductServiceForm from "@/features/product-services/forms/update-product-service";
import { ProductService } from "@/features/product-services/product-service.types";
import { getProduct } from "@/features/product/product.service";
import handleApiError from "@/lib/handle-api-error";
import { queryClient } from "@/lib/query-client";
import { useDialogStore } from "@/store/dialog-store";
import { useQuery } from "@tanstack/react-query";
import {
  Activity,
  Layers,
  Package,
  Palette,
  Pen,
  Plus,
  Star,
  Tag,
  Wrench,
} from "lucide-react";
import { useParams } from "next/navigation";
import { useEffect } from "react";

export default function ProductDetails() {
  const { productId } = useParams<{ productId: string }>();
  const { openDialog } = useDialogStore();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["products", productId],
    queryFn: () => getProduct(productId),
    select: (response) => response.data,
    enabled: !!productId,
    staleTime: Infinity,
    retry: false,
  });

  useEffect(() => {
    if (isError) {
      handleApiError(error, "حدث خطأ أثناء جلب بيانات المنتج.");
    }
  }, [isError, error]);

  if (isLoading) return <LoadingDetails />;

  if (isError) return null;

  if (!data) {
    return <div className="text-center">لا توجد بيانات للمنتج</div>;
  }

  const onSuccess = async () => {
    await queryClient.refetchQueries({
      queryKey: ["products"],
    });
  };

  const dataProduct: InfoDisplayProps = {
    title: data.name,
    desc: data.slug,
    action: null,
    items: [
      {
        label: "الحالة",
        icon: Activity,
        value: <ActiveBadge isActive={data.isActive} />,
      },
      {
        label: "التقييم",
        icon: Star,
        value: <Rating value={data.rating} />,
      },
      {
        label: "الماركة",
        icon: Tag,
        value: data.brand.name,
      },
      {
        label: "التصنيف",
        icon: Layers,
        value: data.category.name,
      },
      {
        label: "عدد الألوان",
        icon: Palette,
        value: data.catalogs.length,
      },
      {
        label: "عدد الخدمات",
        icon: Wrench,
        value: data.productService.length,
      },
    ],
  };

  const dataCatalog: DisplayArrayProps<Catalog> = {
    data: data.catalogs,
    title: "الألوان والمخزون",
    desc: "إدارة ألوان المنتج وأسعار البيع والتكلفة والمخزون.",
    Icon: Package,
    headerAction: (
      <Button
        onClick={() =>
          openDialog(
            <CreateCatalogForm productId={productId} onSuccess={onSuccess} />,
          )
        }
      >
        <Plus />
        اضافة كتالوج
      </Button>
    ),
    headers: [
      {
        key: "image",
        label: "الصوره",
        disPlay: (row) => <DisplayImage {...row.image} />,
      },
      { key: "name", label: "اللون", disPlay: (row) => row.name },
      { key: "stock", label: "المخزون", disPlay: (row) => row.stock },
      {
        key: "lowStockThreshold",
        label: "حد التنبيه للمخزون المنخفض",
        disPlay: (row) => row.lowStockThreshold,
      },
      { key: "unitCost", label: "سعر التكلفة", disPlay: (row) => row.unitCost },
      { key: "unitPrice", label: "سعر البيع", disPlay: (row) => row.unitPrice },
      {
        key: "isActive",
        label: "الحالة",
        disPlay: (row) => <ActiveBadge isActive={row.isActive} />,
      },
    ],
    actions: (row) => (
      <div className="flex items-center justify-around">
        <Button
          variant="outline"
          onClick={() =>
            openDialog(
              <UpdateCatalogForm catalog={row} onSuccess={onSuccess} />,
            )
          }
        >
          <Pen />
          تعديل
        </Button>
        <Button
          variant="destructive"
          onClick={() =>
            openDialog(
              <DeleteCatalogForm catalog={row} onSuccess={onSuccess} />,
            )
          }
        >
          <Pen />
          تعديل
        </Button>
      </div>
    ),
  };

  const dataProductService: DisplayArrayProps<ProductService> = {
    data: data.productService,
    title: "الخدمات المرتبطة بالمنتج",
    desc: "إدارة الخدمات الإضافية وأسعارها.",
    Icon: Wrench,
    headerAction: (
      <Button
        onClick={() =>
          openDialog(
            <CreateProductServiceForm
              productId={productId}
              onSuccess={onSuccess}
            />,
          )
        }
      >
        <Plus />
        إضافة خدمة
      </Button>
    ),
    headers: [
      {
        key: "image",
        label: "الصورة",
        disPlay: (row) => <DisplayImage {...row.image} />,
      },
      {
        key: "serviceId",
        label: "الخدمة",
        disPlay: (row) => row.service.name ?? "—",
      },
      {
        key: "unitCost",
        label: "سعر التكلفة",
        disPlay: (row) => row.unitCost,
      },
      {
        key: "unitPrice",
        label: "سعر البيع",
        disPlay: (row) => row.unitPrice,
      },
      {
        key: "isActive",
        label: "الحالة",
        disPlay: (row) => <ActiveBadge isActive={row.isActive} />,
      },
    ],
    actions: (row) => (
      <div className="flex items-center justify-around">
        <Button
          variant="outline"
          onClick={() =>
            openDialog(
              <UpdateProductServiceForm
                productService={row}
                onSuccess={onSuccess}
              />,
            )
          }
        >
          <Pen />
          تعديل
        </Button>

        <Button
          variant="destructive"
          onClick={() =>
            openDialog(
              <DeleteProductServiceForm
                productService={row}
                onSuccess={onSuccess}
              />,
            )
          }
        >
          <Pen />
          حذف
        </Button>
      </div>
    ),
  };

  return (
    <section className="space-y-6">
      <InfoDisplay {...dataProduct} />

      <DisplayArray {...dataCatalog} />

      <DisplayArray {...dataProductService} />
    </section>
  );
}
