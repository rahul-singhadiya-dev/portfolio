export default function AboutLoading() {
  return (
    <div className="mx-auto flex max-w-[768px] flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8" aria-busy="true" aria-label="Loading about page">
      <div className="h-12 w-1/2 animate-pulse rounded-[8px] bg-surface" />
      <div className="h-6 w-full max-w-[54ch] animate-pulse rounded-[8px] bg-surface" />
      <div className="h-11 w-44 animate-pulse rounded-full bg-surface" />
    </div>
  );
}
