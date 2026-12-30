export default function ContactLoading() {
  return (
    <div className="mx-auto flex max-w-[768px] flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8" aria-busy="true" aria-label="Loading contact page">
      <div className="h-8 w-32 animate-pulse rounded-full bg-surface" />
      <div className="h-12 w-1/2 animate-pulse rounded-[8px] bg-surface" />
      <div className="h-16 w-full animate-pulse rounded-[8px] bg-surface" />
      <div className="h-16 w-full animate-pulse rounded-[8px] bg-surface" />
    </div>
  );
}
