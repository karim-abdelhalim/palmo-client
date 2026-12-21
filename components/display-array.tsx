import { ReactNode } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { LucideIcon } from "lucide-react";

export interface DisplayArrayProps<T extends { id: string }> {
  title: string;
  desc: string;
  Icon: LucideIcon;
  data: T[];
  headers: {
    key?: keyof T;
    label: string;
    disPlay: (row: T) => ReactNode;
  }[];
  headerAction?: ReactNode;
  actions?: (row: T) => ReactNode;
}

export default function DisplayArray<T extends { id: string }>({
  title,
  desc,
  Icon,
  data,
  headers,
  actions,
  headerAction,
}: DisplayArrayProps<T>) {
  return (
    <Card className="gap-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Icon className="size-5" />
          {title}
        </CardTitle>
        <CardDescription className="text-sm">{desc}</CardDescription>
        {headerAction && <CardAction>{headerAction}</CardAction>}
      </CardHeader>

      <CardContent className="p-4">
        {data.length > 0 ? (
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {data.map((row) => (
              <li
                key={row.id}
                className="flex flex-col justify-between gap-3 rounded-lg border bg-card p-3 shadow-sm transition-shadow hover:shadow-md"
              >
                <main className="grid grid-cols-2 gap-y-3">
                  {headers.map((header) => (
                    <div
                      key={`${row.id}-${header.label}`}
                      className="flex flex-col gap-1"
                    >
                      <span className="text-xs font-medium text-muted-foreground">
                        {header.label}
                      </span>
                      <div className="wrap-break-word text-sm font-medium">
                        {header.disPlay(row)}
                      </div>
                    </div>
                  ))}
                </main>
                {actions && (
                  <footer className="w-full border-t pt-2">
                    {actions(row)}
                  </footer>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-center">لا يوجد بيانات</div>
        )}
      </CardContent>
    </Card>
  );
}
