import { PaginationMeta } from "@/types/api-response";
import { Brand } from "../brand/brand.types";
import { Category } from "../category/category.types";
import { Catalog } from "../catalog/catalog.types";
import { ProductService } from "../product-services/product-service.types";

export interface Product {
  id: string;
  name: string;
  slug: string;
  searchName: string;
  brandId: string | null;
  categoryId: string | null;
  featured: string | null;
  rating: number;
  isActive: boolean;
  createdAt: string;
  productService: ProductService[];
}

export interface GetProductsData {
  items: Product[];
  pagination: PaginationMeta;
}

export interface ProductDetails extends Product {
  id: string;
  name: string;
  searchName: string;
  description: string | null;
  brandId: string;
  categoryId: string;
  brand: Brand;
  category: Category;
  createdAt: string;
  catalogs: Catalog[];
  productService: ProductService[];
}

export type GetProductData = ProductDetails;
export type CreateProductData = Product;
export type UpdateProductData = Product;
export type DeleteProductData = Product;
