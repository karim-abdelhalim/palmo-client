"use client";
import { Card, CardContent, CardFooter } from "../ui/card";
import HeaderTable, { type HeaderTableProps } from "../table/header-table";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { PaginationMeta } from "@/types/api-response";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Ellipsis } from "lucide-react";
import handleApiError from "@/lib/handle-api-error";

export interface DataTableProps<T extends { id: string }> {
  columns: {
    key?: keyof T;
    label: string;
    hidden?: boolean;
    disPlay: (row: T) => ReactNode;
  }[];
  setPage?: (page: number) => void;
  rows?: T[];
  isLoading?: boolean;
  pagination?: PaginationMeta;
  actions?: { label: string; icon: ReactNode; onClick: (row: T) => void }[];
  error?: Error | null;
}

export interface CustomTableProps<T extends { id: string }> {
  headerTable: HeaderTableProps;
  dataTable: DataTableProps<T>;
  footerTable?: ReactNode;
}

export default function CustomTable<T extends { id: string }>({
  headerTable,
  dataTable,
  footerTable,
}: CustomTableProps<T>) {
  const pagination = dataTable.pagination;

  handleApiError(dataTable.error, "حدث خطأ أثناء جلب البيانات.");

  return (
    <section>
      <Card>
        <HeaderTable {...headerTable} />
        <CardContent>
          <Table>
            <TableCaption>
              {footerTable ? (
                footerTable
              ) : (
                <span>
                  إجمالي النتائج:{" "}
                  {pagination?.total ?? dataTable.rows?.length ?? 0}
                </span>
              )}
            </TableCaption>
            <TableHeader>
              <TableRow>
                {dataTable.actions && (
                  <TableHead className="text-right">الإجراءات</TableHead>
                )}
                {dataTable.columns.map((column) => {
                  if (column.hidden) return;
                  return (
                    <TableHead key={`${column.label}`} className="text-right">
                      {column.label}
                    </TableHead>
                  );
                })}
              </TableRow>
            </TableHeader>
            <TableBody>
              {dataTable.isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell
                      colSpan={
                        dataTable.columns.length + (dataTable.actions ? 1 : 0)
                      }
                    >
                      <Skeleton className="w-full h-11" />
                    </TableCell>
                  </TableRow>
                ))
              ) : dataTable.rows && dataTable.rows.length > 0 ? (
                dataTable.rows.map((row) => (
                  <TableRow key={row.id}>
                    {dataTable.actions && (
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant={"ghost"}>
                              <Ellipsis />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuGroup>
                            <DropdownMenuContent align="end">
                              {dataTable.actions.map((action) => (
                                <DropdownMenuItem
                                  key={action.label}
                                  className="flex items-center gap-3"
                                  onClick={() => action.onClick(row)}
                                >
                                  {action.icon}
                                  {action.label}
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuContent>
                          </DropdownMenuGroup>
                        </DropdownMenu>
                      </TableCell>
                    )}
                    {dataTable.columns.map((column) => {
                      if (column.hidden) return;
                      return (
                        <TableCell
                          key={`${row.id}-${column.label}`}
                          className="text-right"
                        >
                          {column.disPlay(row)}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={
                      dataTable.columns.length + (dataTable.actions ? 1 : 0)
                    }
                    className="text-center"
                  >
                    لايوجد بيانات
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
        {pagination && (
          <CardFooter className="flex justify-between sm:flex-row sm:items-center flex-col items-start gap-3">
            <div>
              الصفحة {pagination.page ?? 0} من {pagination.totalPages ?? 0}
            </div>
            <div className="w-full sm:w-auto grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                size="sm"
                disabled={!pagination.hasPreviousPage}
                onClick={() =>
                  dataTable.setPage
                    ? dataTable.setPage(pagination.previousPage ?? 0)
                    : undefined
                }
              >
                السابق
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={!pagination.hasNextPage}
                onClick={() =>
                  dataTable.setPage
                    ? dataTable.setPage(pagination.nextPage ?? 0)
                    : undefined
                }
              >
                التالي
              </Button>
            </div>
          </CardFooter>
        )}
      </Card>
    </section>
  );
}
