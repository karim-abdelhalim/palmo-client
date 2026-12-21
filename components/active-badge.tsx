import { Badge } from "@/components/ui/badge";

interface ActiveBadgeProps {
  isActive: boolean;
}

export default function ActiveBadge({ isActive }: ActiveBadgeProps) {
  return (
    <Badge variant={isActive ? "default" : "destructive"}>
      {isActive ? "نشط" : "غير نشط"}
    </Badge>
  );
}