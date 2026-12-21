import CustomPopover from "@/components/custom-popover";
import { OrderItemService } from "@/features/order/order.types";

export default function DisplayOrderItemServices({
  services,
}: {
  services: Pick<
    OrderItemService,
    "serviceName" | "id" | "details" | "quantity" | "unitPrice" | "totalPrice"
  >[];
}) {
  if (!services.length) {
    return <span className="text-muted-foreground text-sm">لا توجد خدمات</span>;
  }

  return (
    <CustomPopover popoverTrigger="تفاصيل الخدمات">
      {services.map((s, i) => (
        <div
          key={s.id}
          className="rounded-md border bg-muted/30 p-2 space-y-1.5 text-xs"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold">{s.serviceName}</span>
            <span className="text-[10px] text-muted-foreground">#{i + 1}</span>
          </div>

          {s.details && (
            <p className="text-[11px] text-muted-foreground line-clamp-2">
              {s.details}
            </p>
          )}

          <div className="flex items-center justify-between gap-3">
            <span className="text-muted-foreground">
              الكمية:{" "}
              <span className="font-medium text-foreground">{s.quantity}</span>
            </span>

            <span className="text-muted-foreground">
              سعر الوحدة:{" "}
              <span className="font-medium text-foreground">
                {s.unitPrice} ج.م
              </span>
            </span>
          </div>

          <div className="flex justify-between border-t pt-1">
            <span className="text-muted-foreground">الإجمالي</span>
            <span className="font-semibold">{s.totalPrice} ج.م</span>
          </div>
        </div>
      ))}
    </CustomPopover>
  );
}
