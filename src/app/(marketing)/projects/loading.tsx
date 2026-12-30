export default function ProjectsLoading() {
  return (
    <div className="mx-auto flex max-w-[768px] flex-col gap-6 px-4 py-14 sm:px-6 lg:px-8" aria-busy="true" aria-label="Loading projects">
      <div className="h-12 w-1/2 animate-pulse rounded-[8px] bg-surface" />
      <div className="flex flex-wrap gap-2">
        <div className="h-11 w-20 animate-pulse rounded-full bg-surface" />
        <div className="h-11 w-36 animate-pulse rounded-full bg-surface" />
        <div className="h-11 w-32 animate-pulse rounded-full bg-surface" />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="aspect-[16/10] w-full animate-pulse rounded-[12px] bg-surface" />
        <div className="aspect-[16/10] w-full animate-pulse rounded-[12px] bg-surface" />
      </div>
    </div>
  );
}
