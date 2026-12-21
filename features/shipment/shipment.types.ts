import { Carrier } from "../carrier/carrier.types";

export interface Shipment {
  id: string;
  orderId: string;
  carrierId: string;

  trackingNumber: string | null;

  customerShippingCost: number;
  actualShippingCost: number;
  returnShippingCost: number;

  deliveredAt: string | null;
  notes: string | null;
  createdAt: string;

  carrier?: Carrier;
}
