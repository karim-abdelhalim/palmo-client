"use client";

import { uploadImage } from "@/features/media/media.service";
import { useCallback, useRef } from "react";

export function useImageUpload() {
  const cache = useRef<{ file: File; imageId: string } | null>(null);

  return useCallback(async (file?: File): Promise<string | undefined> => {
    if (!file) return undefined;

    if (cache.current?.file === file) return cache.current.imageId;

    const response = await uploadImage(file);
    cache.current = { file, imageId: response.data.id };

    return response.data.id;
  }, []);
}
