import { PaginationMeta } from "@/types/api-response";
import type { Image } from "@/features/media/media.types";
import { Service } from "../service/service.types";

export interface ProductService {
  id: string;
  productId: string;
  serviceId: string;
  unitCost: number;
  unitPrice: number;
  imageId: string | null;
  image?: Image | null;
  isActive: boolean;
  createdAt: string;
  service: Service;
}

export interface GetProductServicesData {
  items: ProductService[];
  pagination: PaginationMeta;
}

export type GetProductServiceData = ProductService;
export type CreateProductServiceData = ProductService;
export type UpdateProductServiceData = ProductService;
export type DeleteProductServiceData = ProductService;
