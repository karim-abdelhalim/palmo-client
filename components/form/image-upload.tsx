"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { ImagePlus, Loader2 } from "lucide-react";

import { Button } from "../ui/button";
import { uploadImage } from "@/features/media/media.service";
import handleApiError from "@/lib/handle-api-error";

const MAX_SIZE = 5 * 1024 * 1024;

interface ImageUploadProps {
  id: string;
  initialUrl?: string | null;
  deferUpload?: boolean;
  onChange: (value?: string | File) => void;
  onBlur?: () => void;
}

export default function ImageUpload({
  id,
  initialUrl,
  deferUpload = false,
  onChange,
  onBlur,
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const objectUrlRef = useRef<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    initialUrl ?? null,
  );
  const [isUploading, setIsUploading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const revokeObjectUrl = () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
  };

  useEffect(() => revokeObjectUrl, []);

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setLocalError("يجب اختيار ملف صورة");
      return;
    }

    if (file.size > MAX_SIZE) {
      setLocalError("يجب ألا يتجاوز حجم الصورة 5 ميجابايت");
      return;
    }

    setLocalError(null);

    if (deferUpload) {
      revokeObjectUrl();
      objectUrlRef.current = URL.createObjectURL(file);
      setPreviewUrl(objectUrlRef.current);
      onChange(file);
      onBlur?.();
      return;
    }

    setIsUploading(true);

    try {
      const response = await uploadImage(file);
      setPreviewUrl(response.data.url);
      onChange(response.data.id);
    } catch (error) {
      handleApiError(error, "حدث خطأ أثناء رفع الصورة.");
    } finally {
      setIsUploading(false);
      onBlur?.();
    }
  };

  const handleRemove = () => {
    revokeObjectUrl();
    setPreviewUrl(null);
    setLocalError(null);
    onChange(undefined);
    onBlur?.();
  };

  return (
    <div className="flex items-center gap-4">
      <div className="relative flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-dashed bg-muted">
        {previewUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={previewUrl}
            alt="معاينة الصورة"
            className="size-full object-cover"
          />
        ) : (
          <ImagePlus className="size-6 text-muted-foreground" />
        )}

        {isUploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/70">
            <Loader2 className="size-5 animate-spin" />
          </div>
        )}
      </div>

      <div className="flex flex-col items-start gap-2">
        <div className="flex gap-2">
          <Button
            id={id}
            type="button"
            variant="outline"
            size="sm"
            disabled={isUploading}
            onClick={() => inputRef.current?.click()}
          >
            {isUploading
              ? "جاري الرفع..."
              : previewUrl
                ? "تغيير الصورة"
                : "اختيار صورة"}
          </Button>

          {previewUrl && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={isUploading}
              onClick={handleRemove}
            >
              إزالة
            </Button>
          )}
        </div>

        {localError && (
          <p role="alert" className="text-sm text-destructive">
            {localError}
          </p>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />
    </div>
  );
}