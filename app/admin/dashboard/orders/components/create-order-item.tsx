"use client";
import CustomForm, { CustomFormProps } from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { Catalog } from "@/features/catalog/catalog.types";
import {
  CreateOrderItemDto,
  CreateOrderItemSchema,
} from "@/features/order/order.validation";

export default function CreateOrderItem({
  catalog,
  onSubmit,
}: {
  catalog: Catalog;
  onSubmit: (item: CreateOrderItemDto) => void;
}) {
  const configForm: CustomFormProps<CreateOrderItemDto> = {
    schema: CreateOrderItemSchema,
    storageKey: "create-order-item-form",
    title: catalog.product.name,
    description: catalog.name,
    onSubmit,
    defaultValues: {
      catalogId: catalog.id,
      quantity: 1,
      orderItemServices: [
        {
          details: "",
          productServiceId: "",
          quantity: 0,
        },
      ],
    },
    inputs: [
      {
        label: "كمية المنتج",
        name: "quantity",
        type: InputType.NUMBER,
      },
    ],
    fieldArray: [
      {
        name: "orderItemServices",
        defaultValue: {
          details: "",
          productServiceId: "",
          quantity: 1,
        },
        inputs: [
          {
            label: "الخدمة",
            name: "orderItemServices.0.productServiceId",
            type: InputType.SELECT,
            select: {
              options: catalog.product.productService.map((s) => ({
                label: s.service.searchName,
                value: s.id,
              })),
            },
          },
          {
            label: "كمية الخدمة",
            name: "orderItemServices.0.quantity",
            type: InputType.NUMBER,
          },
          {
            label: "تفاصيل الخدمة",
            name: "orderItemServices.0.details",
            type: InputType.TEXTAREA,
          },
        ],
      },
    ],
  };

  return <CustomForm {...configForm} />;
}
