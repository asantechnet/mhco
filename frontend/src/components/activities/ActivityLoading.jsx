import Skeleton from "../ui/Skeleton";

export function ActivityCardSkeleton({ className = "" }) {
  return <div aria-hidden="true" className={`overflow-hidden rounded-2xl border border-border bg-white shadow-sm ${className}`}><Skeleton className="aspect-[16/10] w-full" /><div className="space-y-4 p-5 sm:p-6"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-7 w-11/12" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-4/5" /><Skeleton className="h-4 w-28" /></div></div>;
}

export function ActivityDetailSkeleton({ label }) {
  return <main aria-busy="true" aria-label={label} className="bg-surface-muted px-5 pb-24 pt-8 sm:px-8 sm:pt-12"><div className="mx-auto max-w-7xl"><div className="grid overflow-hidden rounded-3xl bg-brand-primary lg:grid-cols-[1.05fr_.95fr]"><div className="space-y-6 p-7 sm:p-10 lg:p-14"><Skeleton className="h-7 w-28" /><Skeleton className="h-12 w-full" /><Skeleton className="h-12 w-4/5" /><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-3/4" /></div><Skeleton className="min-h-72 w-full lg:min-h-full" /></div><div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_19rem]"><div className="rounded-2xl bg-white p-7"><Skeleton className="h-7 w-40" /><Skeleton className="mt-7 h-5 w-full" /><Skeleton className="mt-3 h-5 w-11/12" /><Skeleton className="mt-3 h-5 w-4/5" /></div><Skeleton className="h-64 w-full rounded-2xl" /></div></div></main>;
}
