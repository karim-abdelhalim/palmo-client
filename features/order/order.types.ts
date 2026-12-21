import { PaginationMeta } from "@/types/api-response";
import type { Customer } from "@/features/customer/customer.types";
import type { Catalog } from "@/features/catalog/catalog.types";
import { User } from "../user/user.types";
import { Payment } from "../payment/payment.types";
import { Shipment } from "../shipment/shipment.types";

export const OrderStatus = {
  PENDING: "PENDING",
  CONFIRMED: "CONFIRMED",
  PREPARED: "PREPARED",
  SHIPPED: "SHIPPED",
  DELIVERED: "DELIVERED",
  CANCELLED: "CANCELLED",
  RETURNED: "RETURNED",
} as const;

export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];

export const orderStatusLabels: Record<OrderStatus, string> = {
  PENDING: "قيد الانتظار",
  CONFIRMED: "مؤكد",
  PREPARED: "تم التجهيز",
  SHIPPED: "تم الشحن",
  DELIVERED: "تم التسليم",
  CANCELLED: "ملغي",
  RETURNED: "مرتجع",
};

export const orderStatusTransitions: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["PREPARED", "CANCELLED"],
  PREPARED: ["SHIPPED", "RETURNED"],
  SHIPPED: ["DELIVERED", "RETURNED"],
  CANCELLED: ["CONFIRMED"],
  DELIVERED: [],
  RETURNED: [],
};

export interface OrderItemService {
  id: string;
  orderItemId: string;
  productServiceId: string;
  serviceName: string;
  details: string;
  unitCost: number;
  unitPrice: number;
  quantity: number;
  totalCost: number;
  totalPrice: number;
  totalProfit: number;
  createdAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  catalogId: string;
  quantity: number;

  unitCost: number;
  unitPrice: number;

  productTotalPrice: number;
  productTotalCost: number;

  servicesTotalPrice: number;
  servicesTotalCost: number;

  totalCost: number;
  totalPrice: number;
  totalProfit: number;

  createdAt: string;

  catalog: Catalog;
  orderItemServices: OrderItemService[];
}

export interface Order {
  id: string;
  customerId: string;
  status: OrderStatus;
  totalCost: number;
  totalPrice: number;
  totalProfit: number;
  totalPaid: number;
  remainingAmount: number;
  totalLoss: number;
  createdById: string;
  createdAt: string;
  orderItems: OrderItem[];
  customer: Customer;
  createdBy: User;
  payments: Payment[];
  shipment: Shipment | null;
}

export interface GetOrdersData {
  items: Order[];
  pagination: PaginationMeta;
}

export type GetOrderData = Order;
export type CreateOrderData = Order;
export type UpdateOrderData = Order;
export type DeleteOrderData = Order;
