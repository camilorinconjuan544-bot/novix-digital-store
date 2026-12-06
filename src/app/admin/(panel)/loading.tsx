export default function Loading() {
  return (
    <div className="space-y-5">
      <div className="h-3 w-20 animate-pulse bg-line" />
      <div className="h-10 w-64 animate-pulse bg-line" />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="h-24 animate-pulse border border-line bg-surface" />
        ))}
      </div>
      <div className="h-64 animate-pulse border border-line bg-surface" />
    </div>
  );
}
