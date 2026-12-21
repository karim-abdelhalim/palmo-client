import { Star } from "lucide-react";

interface RatingProps {
  value: number;
}

export default function Rating({ value }: RatingProps) {
  const rating = Math.max(0, Math.min(5, Math.round(value)));

  return (
    <div className="flex items-center gap-1" dir="rtl">
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className={`size-4 ${
            index < rating
              ? "fill-yellow-400 text-yellow-400"
              : "fill-muted text-muted-foreground/30"
          }`}
        />
      ))}
    </div>
  );
}