"use client";

import { ReactNode } from "react";
import { Plus, Search } from "lucide-react";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { CardDescription, CardHeader, CardTitle } from "../ui/card";
import { useDialogStore } from "@/store/dialog-store";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";

export interface HeaderTableProps {
  title: string;
  desc?: string;
  icon: ReactNode;
  header?: {
    type?: "children" | "form";
    label?: string;
    children: ReactNode;
  };

  search?: {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
  };

  filters?: {
    filters: Record<string, unknown>;
    onChange: (key: string, value: string) => void;
    options: {
      key: string;
      title: string;
      values: {
        label: string;
        value: string;
      }[];
    }[];
  };
}

export default function HeaderTable({
  title,
  desc,
  icon,
  search,
  filters,
  header,
}: HeaderTableProps) {
  const { openDialog } = useDialogStore();

  return (
    <CardHeader>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* العنوان والأيقونة */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary text-white sm:size-12">
            {icon}
          </div>
          <div className="min-w-0">
            <CardTitle className="truncate">{title}</CardTitle>
            <CardDescription className="line-clamp-2">{desc}</CardDescription>
          </div>
        </div>

        {/* البحث والأدوات */}
        <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:w-auto lg:flex-1 lg:justify-end">
          {search && (
            <div className="relative w-full sm:flex-1 lg:max-w-xs lg:flex-none">
              <Search className="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search.value}
                onChange={(e) => {
                  search.onChange(e.target.value);
                }}
                className="w-full ps-9"
                placeholder={search.placeholder ?? "بحث"}
              />
            </div>
          )}

          {(filters || header) && (
            <div className="flex w-full items-stretch gap-3 sm:w-auto">
              {filters && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="flex-1 sm:flex-none">
                      تصفيه
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="max-h-80 w-56 overflow-y-auto p-2"
                    align="start"
                    onCloseAutoFocus={(e) => e.preventDefault()}
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      className="mb-2 w-full"
                      onClick={() => {
                        filters.options.forEach((option) => {
                          filters.onChange(option.key, "");
                        });
                      }}
                    >
                      مسح التصفية
                    </Button>
                    {filters.options.map((option) => (
                      <DropdownMenuGroup
                        key={option.key}
                        dir="rtl"
                        className="py-1"
                      >
                        <DropdownMenuLabel>{option.title}</DropdownMenuLabel>
                        <RadioGroup
                          value={String(filters.filters[option.key] ?? "")}
                          onValueChange={(value) => {
                            filters.onChange(option.key, value);
                          }}
                          dir="rtl"
                          className="gap-2 px-2"
                        >
                          {option.values.map((value) => (
                            <div
                              key={`${option.key}-${value.value}`}
                              className="flex items-center gap-3"
                            >
                              <RadioGroupItem
                                value={value.value}
                                id={`${option.key}-${value.value}`}
                              />
                              <Label
                                htmlFor={`${option.key}-${value.value}`}
                                className="flex-1 cursor-pointer"
                              >
                                {value.label}
                              </Label>
                            </div>
                          ))}
                        </RadioGroup>
                      </DropdownMenuGroup>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}

              {header &&
                (header.type !== "children" ? (
                  <Button
                    className="flex flex-1 items-center gap-1 sm:flex-none"
                    onClick={() => {
                      openDialog(header.children);
                    }}
                  >
                    <Plus />
                    {header.label}
                  </Button>
                ) : (
                  <div className="flex flex-1 flex-col justify-center gap-2 sm:flex-none">
                    {header.label && (
                      <span className="text-sm font-medium">
                        {header.label}
                      </span>
                    )}
                    <div>{header.children}</div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </CardHeader>
  );
}
