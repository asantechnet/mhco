import {
  ArrowUpRight,
  CalendarDays,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import { localizedPath } from "../../lib/localizedPath";
import Skeleton from "../ui/Skeleton";

const iconClasses = {
  education: "bg-brand-secondary/15 text-brand-primary",
  finance: "bg-emerald-50 text-emerald-700",
  community: "bg-amber-50 text-amber-700",
};

export function JobCardSkeleton() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4"><Skeleton className="h-5 w-24 rounded-full" /><Skeleton className="size-10 shrink-0 rounded-full" /></div>
      <Skeleton className="mt-7 h-6 w-4/5" />
      <Skeleton className="mt-2 h-4 w-2/5" />
      <div className="mt-4 space-y-2"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /></div>
      <div className="mt-7 flex flex-col gap-3 border-t border-border pt-5"><div className="flex items-center gap-2.5"><Skeleton className="size-4 rounded-full" /><Skeleton className="h-4 w-32" /></div><div className="flex items-center gap-2.5"><Skeleton className="size-4 rounded-full" /><Skeleton className="h-4 w-28" /></div></div>
      <Skeleton className="mt-6 h-5 w-32" />
    </div>
  );
}

export default function JobCard({ job, locale, labels, Icon }) {
  const content = job.content[locale] ?? job.content.en;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-secondary/50 hover:shadow-[0_1.25rem_3rem_var(--brand-primary-shadow-16)] motion-reduce:transition-none">
      <div className="flex items-start justify-between gap-4">
        <span className="rounded-full bg-brand-primary/7 px-3 py-1.5 text-xs font-extrabold text-brand-primary">
          {content.type}
        </span>
        <span className={`grid size-10 shrink-0 place-items-center rounded-full ${iconClasses[job.icon] ?? iconClasses.education}`}><Icon aria-hidden="true" className="size-5" /></span>
      </div>
      <h2 className="mt-7 font-heading text-xl font-extrabold leading-snug tracking-tight text-ink transition duration-300 group-hover:text-brand-primary">
        {content.title}
      </h2>
      <p className="mt-2 text-sm font-semibold text-brand-secondary">
        {content.department}
      </p>
      <p className="mt-4 text-sm leading-6 text-muted">{content.summary}</p>
      <dl className="mt-7 flex flex-col gap-3 border-t border-border pt-5 text-sm">
        <div className="flex items-center gap-2.5 text-muted">
          <MapPin
            aria-hidden="true"
            className="size-4 shrink-0 text-brand-secondary"
          />
          <dt className="sr-only">{labels.location}</dt>
          <dd>{content.location}</dd>
        </div>
        <div className="flex items-center gap-2.5 text-muted">
          <CalendarDays
            aria-hidden="true"
            className="size-4 shrink-0 text-brand-secondary"
          />
          <dt className="sr-only">{labels.deadline}</dt>
          <dd>{content.deadline}</dd>
        </div>
      </dl>
      <span className="mt-6 inline-flex items-center gap-2 self-start text-sm font-extrabold text-brand-primary transition group-hover:text-brand-secondary">
        {labels.viewDetails}
        <ArrowUpRight aria-hidden="true" className="size-4 rtl:rotate-[-90deg]" />
      </span>
      <Link
        aria-label={`${labels.viewDetails}: ${content.title}`}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-offset-[-0.25rem]"
        to={localizedPath(locale, `jobs/${job.slug}`)}
      />
    </article>
  );
}
