import { Loader2 } from "lucide-react";
import { useState } from "react";
import DisplayImage from "./display-image";
import { Input } from "./ui/input";
import { Popover, PopoverAnchor, PopoverContent } from "./ui/popover";

export interface CustomSearchProps<T extends { id: string }> {
  isLoading: boolean;
  search: string;
  setSearch: (search: string) => void;
  data: T[];
  getTitle: (item: T) => string;
  getSubtitle?: (item: T) => string;
  getImage?: (item: T) => { url: string; alt: string } | undefined | null;
  onSelect: (item: T) => void;
}

export default function CustomSearch<T extends { id: string }>({
  isLoading,
  search,
  setSearch,
  data,
  getTitle,
  getSubtitle,
  onSelect,
  getImage,
}: CustomSearchProps<T>) {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <Input
          placeholder="ابحث..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
        />
      </PopoverAnchor>
      <PopoverContent
        className="w-(--radix-popover-trigger-width) p-1 max-h-80 overflow-y-auto"
        align="start"
        onOpenAutoFocus={(e) => e.preventDefault()}
        onInteractOutside={(e) => {
          if (e.target instanceof HTMLInputElement) e.preventDefault();
        }}
      >
        {isLoading ? (
          <div className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" />
            جاري البحث...
          </div>
        ) : data.length > 0 ? (
          data.map((item) => {
            const image = getImage?.(item);

            return (
              <div
                key={item.id}
                className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-3 hover:bg-accent"
                onClick={() => {
                  onSelect(item);
                  setOpen(false);
                }}
              >
                {image?.url && <DisplayImage url={image.url} alt={image.alt} />}

                <div className="min-w-0 flex-1 space-y-1">
                  <p className="truncate text-sm font-semibold">
                    {getTitle(item)}
                  </p>
                  {getSubtitle && (
                    <p className="truncate text-xs text-muted-foreground">
                      {getSubtitle(item)}
                    </p>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="py-6 text-center text-sm text-muted-foreground">
            لا توجد نتائج
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
