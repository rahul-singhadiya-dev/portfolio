export default function MarketingLoading() {
  return (
    <div className="mx-auto flex max-w-[768px] flex-col gap-8 px-4 py-16 sm:px-6 lg:px-8" aria-busy="true" aria-label="Loading">
      <div className="h-10 w-2/3 animate-pulse rounded-[8px] bg-surface" />
      <div className="h-5 w-full max-w-[48ch] animate-pulse rounded-[8px] bg-surface" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="aspect-[16/10] w-full animate-pulse rounded-[12px] bg-surface" />
        <div className="aspect-[16/10] w-full animate-pulse rounded-[12px] bg-surface" />
      </div>
    </div>
  );
}
