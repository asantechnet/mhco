import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { formatActivityDate } from "../../content/activitiesContent";
import { localizedPath } from "../../lib/localizedPath";

export default function ActivityCard({
  activity,
  locale,
  label,
  variant = "default",
}) {
  // A locale change can render once before the new API response arrives. Keep
  // the previous locale's card from crashing while that transition completes.
  const content = activity.content?.[locale] ?? activity.content?.en ?? {};
  const isCarouselCard = variant === "carousel";

  return (
    <article className={`group h-full overflow-hidden rounded-2xl border border-border/80 bg-white ${isCarouselCard ? "home-activities__card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-secondary/50 hover:shadow-[0_1rem_2.5rem_var(--brand-primary-shadow-16)]" : "shadow-[0_0.5rem_1.75rem_var(--brand-primary-shadow-08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-secondary/50 hover:shadow-[0_1.25rem_3rem_var(--brand-primary-shadow-16)]"}`}>
      <Link
        aria-label={`${label}: ${content.title}`}
        className="flex h-full flex-col"
        to={localizedPath(locale, `activities/${activity.slug}`)}
      >
        <div
          className={`relative overflow-hidden bg-brand-primary/10 ${isCarouselCard ? "home-activities__image" : "aspect-[16/10]"}`}
        >
          <img
            alt=""
            className="size-full object-cover transition duration-700 ease-out group-hover:scale-105"
            src={activity.image}
          />
          <span className="absolute start-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-extrabold text-brand-primary shadow-sm backdrop-blur-sm">
            {content.category}
          </span>
          <span className="absolute end-4 top-4 grid size-9 translate-y-1 place-items-center rounded-full bg-brand-primary text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 rtl:rotate-[-90deg]"><ArrowUpRight aria-hidden="true" className="size-4" /></span>
        </div>
        <div
          className={`flex flex-1 flex-col ${isCarouselCard ? "home-activities__card-content" : "p-5 sm:p-6"}`}
        >
          <div className="flex flex-wrap gap-x-3 gap-y-2 text-xs font-semibold text-muted">
            <span className="inline-flex items-center gap-1.5 before:hidden sm:before:block sm:before:h-3 sm:before:w-px sm:before:bg-border sm:before:me-1">
              <CalendarDays
                aria-hidden="true"
                className="size-4 text-brand-secondary"
              />
              {formatActivityDate(activity.date, locale)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin
                aria-hidden="true"
                className="size-4 text-brand-secondary"
              />
              {content.location}
            </span>
          </div>
          <h2
            className={`mt-4 line-clamp-2 font-heading text-h4 font-extrabold leading-snug text-ink transition-colors group-hover:text-brand-primary ${isCarouselCard ? "home-activities__card-title" : ""}`}
          >
            {content.title}
          </h2>
          <p
            className={`mt-3 text-sm leading-6 text-muted sm:text-base sm:leading-7 ${isCarouselCard ? "home-activities__card-summary line-clamp-2" : "line-clamp-3"}`}
          >
            {content.excerpt}
          </p>
          <span
            className={`inline-flex items-center gap-2 text-sm font-extrabold text-brand-primary transition-colors group-hover:text-brand-secondary ${isCarouselCard ? "home-activities__card-link" : "mt-5"}`}
          >
            {label}
            <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:rotate-[-90deg] rtl:group-hover:-translate-x-0.5" />
          </span>
        </div>
      </Link>
    </article>
  );
}
