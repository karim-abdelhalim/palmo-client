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
import { Separator } from "./ui/separator";
import CustomPopover from "./custom-popover";

export interface InfoDisplayProps {
  title: string;
  desc: string;
  action: ReactNode;
  items: {
    label: string;
    icon: LucideIcon;
    value: ReactNode;
    hidden?: boolean;
  }[];
}

export default function InfoDisplay({
  title,
  desc,
  action,
  items,
}: InfoDisplayProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{desc}</CardDescription>
        <CardAction className="flex flex-col gap-2">{action}</CardAction>
      </CardHeader>
      <Separator className="my-5" />
      <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => {
          if (item.hidden) {
            return null;
          }
          return (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-lg border bg-card p-3 transition-colors hover:bg-accent/40"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <item.icon className="size-5" />
              </div>

              <div className="flex min-w-0 flex-col gap-1">
                <span className="text-sm text-muted-foreground">
                  {item.label}
                </span>

                <div className="truncate text-sm font-semibold">
                  <CustomPopover>{item.value}</CustomPopover>
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
