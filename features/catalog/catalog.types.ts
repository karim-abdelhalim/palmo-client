import { PaginationMeta } from "@/types/api-response";
import type { Image } from "@/features/media/media.types";
import { Product } from "../product/product.types";

export interface Catalog {
  id: string;
  productId: string;
  name: string;
  searchName: string;
  productName: string;
  barcode: string;
  unitPrice: number;
  compareAtPrice: number | null;
  unitCost: number;
  stock: number;
  lowStockThreshold: number;
  imageId: string | null;
  image?: Image | null;
  isActive: boolean;
  createdAt: string;
  product: Product;
}

export interface GetCatalogsData {
  items: Catalog[];
  pagination: PaginationMeta;
}

export type GetCatalogData = Catalog;
export type CreateCatalogData = Catalog;
export type UpdateCatalogData = Catalog;
export type DeleteCatalogData = Catalog;
