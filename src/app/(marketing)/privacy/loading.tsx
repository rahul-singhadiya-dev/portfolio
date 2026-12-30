export default function PrivacyLoading() {
  return (
    <div className="mx-auto flex max-w-[768px] flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8" aria-busy="true" aria-label="Loading privacy page">
      <div className="h-12 w-1/3 animate-pulse rounded-[8px] bg-surface" />
      <div className="h-5 w-full max-w-[60ch] animate-pulse rounded-[8px] bg-surface" />
      <div className="h-5 w-full max-w-[54ch] animate-pulse rounded-[8px] bg-surface" />
    </div>
  );
}
