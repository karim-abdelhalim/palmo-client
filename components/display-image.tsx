interface DisplayImageProps {
  url?: string;
  alt?: string;
}

export default function DisplayImage({ url, alt }: DisplayImageProps) {
  if (!url) {
    return (
      <div className="flex size-15 items-center justify-center rounded-md bg-muted text-xs text-muted-foreground">
        لا توجد صورة
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={alt || "صورة"}
      className="size-15 rounded-md border object-cover"
      loading="lazy"
    />
  );
}
