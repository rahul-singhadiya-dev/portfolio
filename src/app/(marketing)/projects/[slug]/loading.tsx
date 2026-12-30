export default function CaseStudyLoading() {
  return (
    <div className="mx-auto flex max-w-[768px] flex-col gap-6 px-4 py-12 sm:px-6 lg:px-8" aria-busy="true" aria-label="Loading project">
      <div className="h-8 w-28 animate-pulse rounded-full bg-surface" />
      <div className="h-12 w-3/4 animate-pulse rounded-[8px] bg-surface" />
      <div className="h-6 w-2/3 animate-pulse rounded-[8px] bg-surface" />
      <div className="aspect-[16/10] w-full animate-pulse rounded-[12px] bg-surface" />
    </div>
  );
}
