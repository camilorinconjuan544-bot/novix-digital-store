import { clsx } from "clsx";

export function Skeleton({ className }: { className?: string }) {
  return <div className={clsx("shimmer chamfer-sm", className)} aria-hidden="true" />;
}

export function ProductCardSkeleton() {
  return (
    <div className="surface chamfer p-3">
      <Skeleton className="aspect-[4/3] w-full" />
      <div className="mt-4 space-y-3 px-1 pb-2">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <div className="flex items-center justify-between pt-3">
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-10 w-28" />
        </div>
      </div>
    </div>
  );
}
