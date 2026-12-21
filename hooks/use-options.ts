"use client";

import { SelectConfig } from "@/components/form/custom-input";
import { getBrands } from "@/features/brand/brand.service";
import { getCarriers } from "@/features/carrier/carrier.service";
import { getCatalogs } from "@/features/catalog/catalog.service";
import { getCategories } from "@/features/category/category.service";
import { getCustomers } from "@/features/customer/customer.service";
import { getGovernorates } from "@/features/governorate/governorate.service";
import { getProducts } from "@/features/product/product.service";
import { getServices } from "@/features/service/service.service";
import { useInfiniteQuery } from "@tanstack/react-query";

export const useGovernorateOptions = (): SelectConfig => {
  const { data, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ["governorates", "options"],
      queryFn: ({ pageParam }) =>
        getGovernorates({
          page: pageParam,
          limit: 100,
          sortOrder: "desc",
          isActive: true,
        }),
      initialPageParam: 1,
      getNextPageParam: (lastPage) =>
        lastPage.data.pagination.hasNextPage
          ? lastPage.data.pagination.nextPage
          : undefined,
      retry: false,
      staleTime: Infinity,
    });

  return {
    isLoadingMore: isFetchingNextPage,
    hasMore: hasNextPage ?? false,

    onLoadMore: () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },

    options:
      data?.pages.flatMap((page) =>
        page.data.governorates.map(({ id, name }) => ({
          label: name,
          value: id,
        })),
      ) ?? [],
  };
};

export const useBrandOptions = (): SelectConfig => {
  const { data, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ["brands", "options"],
      queryFn: ({ pageParam }) =>
        getBrands({
          page: pageParam,
          limit: 100,
          sortOrder: "desc",
          isActive: true,
        }),
      initialPageParam: 1,
      getNextPageParam: (lastPage) =>
        lastPage.data.pagination.hasNextPage
          ? lastPage.data.pagination.nextPage
          : undefined,
      retry: false,
      staleTime: Infinity,
    });

  return {
    isLoadingMore: isFetchingNextPage,
    hasMore: hasNextPage ?? false,

    onLoadMore: () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },

    options:
      data?.pages.flatMap((page) =>
        page.data.items.map(({ id, name }) => ({
          label: name,
          value: id,
        })),
      ) ?? [],
  };
};

export const useCategoryOptions = (): SelectConfig => {
  const { data, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ["categories", "options"],
      queryFn: ({ pageParam }) =>
        getCategories({
          page: pageParam,
          limit: 100,
          sortOrder: "desc",
          isActive: true,
        }),
      initialPageParam: 1,
      getNextPageParam: (lastPage) =>
        lastPage.data.pagination.hasNextPage
          ? lastPage.data.pagination.nextPage
          : undefined,
      retry: false,
      staleTime: Infinity,
    });

  return {
    isLoadingMore: isFetchingNextPage,
    hasMore: hasNextPage ?? false,

    onLoadMore: () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },

    options:
      data?.pages.flatMap((page) =>
        page.data.items.map(({ id, name }) => ({
          label: name,
          value: id,
        })),
      ) ?? [],
  };
};

export const useProductOptions = (): SelectConfig => {
  const { data, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ["products", "options"],
      queryFn: ({ pageParam }) =>
        getProducts({
          page: pageParam,
          limit: 100,
          sortOrder: "desc",
          isActive: true,
        }),
      initialPageParam: 1,
      getNextPageParam: (lastPage) =>
        lastPage.data.pagination.hasNextPage
          ? lastPage.data.pagination.nextPage
          : undefined,
      retry: false,
      staleTime: Infinity,
    });

  return {
    isLoadingMore: isFetchingNextPage,
    hasMore: hasNextPage ?? false,

    onLoadMore: () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },

    options:
      data?.pages.flatMap((page) =>
        page.data.items.map(({ id, name }) => ({
          label: name,
          value: id,
        })),
      ) ?? [],
  };
};

export const useServiceOptions = (): SelectConfig => {
  const { data, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ["services", "options"],
      queryFn: ({ pageParam }) =>
        getServices({
          page: pageParam,
          limit: 100,
          sortOrder: "desc",
          isActive: true,
        }),
      initialPageParam: 1,
      getNextPageParam: (lastPage) =>
        lastPage.data.pagination.hasNextPage
          ? lastPage.data.pagination.nextPage
          : undefined,
      retry: false,
      staleTime: Infinity,
    });

  return {
    isLoadingMore: isFetchingNextPage,
    hasMore: hasNextPage ?? false,

    onLoadMore: () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },

    options:
      data?.pages.flatMap((page) =>
        page.data.items.map(({ id, name }) => ({
          label: name,
          value: id,
        })),
      ) ?? [],
  };
};

export const useCustomerOptions = (): SelectConfig => {
  const { data, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ["customers", "options"],
      queryFn: ({ pageParam }) =>
        getCustomers({ page: pageParam, limit: 100, sortOrder: "desc" }),
      initialPageParam: 1,
      getNextPageParam: (lastPage) =>
        lastPage.data.pagination.hasNextPage
          ? lastPage.data.pagination.nextPage
          : undefined,
      retry: false,
      staleTime: Infinity,
    });

  return {
    isLoadingMore: isFetchingNextPage,
    hasMore: hasNextPage ?? false,

    onLoadMore: () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },

    options:
      data?.pages.flatMap((page) =>
        page.data.items.map((item) => ({
          label: `${item.name} - ${item.phone}`,
          value: item.id,
        })),
      ) ?? [],
  };
};

export const useCatalogOptions = (): SelectConfig => {
  const { data, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ["catalogs", "options"],
      queryFn: ({ pageParam }) =>
        getCatalogs({
          page: pageParam,
          limit: 100,
          sortOrder: "desc",
          isActive: true,
          inStock: true,
        }),
      initialPageParam: 1,
      getNextPageParam: (lastPage) =>
        lastPage.data.pagination.hasNextPage
          ? lastPage.data.pagination.nextPage
          : undefined,
      retry: false,
      staleTime: Infinity,
    });

  return {
    isLoadingMore: isFetchingNextPage,
    hasMore: hasNextPage ?? false,

    onLoadMore: () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },

    options:
      data?.pages.flatMap((page) =>
        page.data.items.map((item) => ({
          label: `${item.name} - ${item.barcode}`,
          value: item.id,
        })),
      ) ?? [],
  };
};

export const useCarrierOptions = (): SelectConfig => {
  const { data, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ["carriers", "options"],
      queryFn: ({ pageParam }) =>
        getCarriers({
          page: pageParam,
          limit: 100,
          sortOrder: "desc",
          isActive: true,
        }),
      initialPageParam: 1,
      getNextPageParam: (lastPage) =>
        lastPage.data.pagination.hasNextPage
          ? lastPage.data.pagination.nextPage
          : undefined,
      retry: false,
      staleTime: Infinity,
    });

  return {
    isLoadingMore: isFetchingNextPage,
    hasMore: hasNextPage ?? false,

    onLoadMore: () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },

    options:
      data?.pages.flatMap((page) =>
        page.data.items.map((item) => ({
          label: item.name,
          value: item.id,
        })),
      ) ?? [],
  };
};
