import { LucideIcon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatCompactNumber } from "@/lib/utils";

export interface CardDashboardProps {
  title: string;
  icon: LucideIcon;
  details: {
    label: string;
    value: number;
  }[];
}

export default function CardDashboard({
  details,
  title,
  icon: Icon,
}: CardDashboardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="size-5" />
          </div>
          <CardTitle>{title}</CardTitle>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {details.map((item, index) => (
            <div key={item.label} className="space-y-2">
              <p className="text-sm text-muted-foreground">{item.label}</p>

              <p>{formatCompactNumber(item.value)}</p>

              {index !== details.length - 1 && (
                <Separator className="col-span-2" />
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
