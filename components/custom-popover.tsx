import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "./ui/button";
import { ReactNode } from "react";

type CustomPopoverProps = {
  children?: ReactNode;
  popoverTrigger?: string;
  maxLength?: number;
};

export default function CustomPopover({
  children,
  popoverTrigger,
  maxLength = 15,
}: CustomPopoverProps) {
  if (!children) return "—";

  const isString = typeof children === "string";
  const isLong = isString && children.length > maxLength;

  if (!isLong && !popoverTrigger) return children;

  const label =
    popoverTrigger ??
    (isString ? `${children.slice(0, maxLength)}...` : "عرض التفاصيل");

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm">
          {label}
        </Button>
      </PopoverTrigger>

      <PopoverContent side="bottom">
        <PopoverHeader>
          <PopoverDescription>{children}</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  );
}
