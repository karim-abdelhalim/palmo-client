import { Skeleton } from "./ui/skeleton";

export default function LoadingDetails() {
  return (
    <div className="w-full h-11/12 p-4">
      <Skeleton className="w-full h-full" />
    </div>
  );
}
