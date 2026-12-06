export function PageSkeleton({ cards = 6 }: { cards?: number }) {
  return (
    <div className="container-nx py-16">
      <div className="h-3 w-28 animate-pulse bg-line" />
      <div className="mt-5 h-12 w-2/3 animate-pulse bg-line" />
      <div className="mt-3 h-12 w-1/2 animate-pulse bg-line" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: cards }).map((_, index) => (
          <div key={index} className="border border-line">
            <div className="aspect-[4/3] animate-pulse bg-surface" />
            <div className="space-y-3 p-4">
              <div className="h-2 w-16 animate-pulse bg-line" />
              <div className="h-4 w-2/3 animate-pulse bg-line" />
              <div className="h-2 w-full animate-pulse bg-line" />
              <div className="h-8 w-1/3 animate-pulse bg-line" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
