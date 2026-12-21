import { PaginationMeta } from "@/types/api-response";
import type { Image } from "@/features/media/media.types";

export interface Brand {
  id: string;
  name: string;
  searchName: string;
  imageId: string | null;
  image?: Image | null;
  isActive: boolean;
  createdAt: string;
}

export interface GetBrandsData {
  items: Brand[];
  pagination: PaginationMeta;
}

export type GetBrandData = Brand;
export type CreateBrandData = Brand;
export type UpdateBrandData = Brand;
export type DeleteBrandData = Brand;
