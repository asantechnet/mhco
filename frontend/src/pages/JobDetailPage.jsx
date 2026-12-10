import { ArrowLeft, BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { jobsPageContent } from "../content/jobsContent";
import { getPublicVacancy, listPublicVacancies, mapVacancy } from "../content/vacancyApi";
import { localizedPath } from "../lib/localizedPath";
import Breadcrumb from "../components/layout/Breadcrumb";
import BlogBody from "../components/blog/BlogBody";
import Skeleton from "../components/ui/Skeleton";
import Button from "../components/ui/Button";

const messages = {
  en: { loading: "Loading opportunity", error: "The opportunity could not be loaded.", missing: "This opportunity is unavailable in this language, has closed, or no longer exists.", retry: "Try again" },
  fa: { loading: "در حال بارگذاری فرصت", error: "بارگذاری فرصت ممکن نشد.", missing: "این فرصت به این زبان موجود نیست، بسته شده یا دیگر وجود ندارد.", retry: "تلاش دوباره" },
  ps: { loading: "د فرصت بارول", error: "فرصت بار نه شو.", missing: "دا فرصت په دې ژبه نشته، تړل شوی یا نور شتون نه لري.", retry: "بیا هڅه وکړئ" },
};

export default function JobDetailPage({ slug, locale, page: routePage }) {
  const page = jobsPageContent[locale] ?? jobsPageContent.en;
  const m = messages[locale] ?? messages.en;
  const [state, setState] = useState({ loading: true });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    getPublicVacancy(slug, locale).then(async (job) => {
      const related = await listPublicVacancies({ locale, exclude: job.id, per_page: 2 }).then((r) => r.data).catch(() => null);
      if (active) setState({ job, related });
    }).catch((error) => { if (active) setState({ error: error.response?.status === 404 ? "missing" : "error" }); });
    return () => { active = false; };
  }, [slug, locale, attempt]);
  if (state.loading) return <><Breadcrumb locale={locale} page={routePage} /><main aria-busy="true" className="bg-surface-muted px-5 py-10 sm:px-8" role="status"><span className="sr-only">{m.loading}</span><div className="mx-auto max-w-7xl"><div className="rounded-3xl bg-brand-primary p-8 sm:p-12"><Skeleton className="h-5 w-28" /><Skeleton className="mt-6 h-12 w-full max-w-2xl" /><Skeleton className="mt-4 h-5 w-full max-w-xl" /></div><div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_19rem]"><Skeleton className="h-72 w-full rounded-2xl" /><Skeleton className="h-64 w-full rounded-2xl" /></div></div></main></>;
  if (state.error) return <><Breadcrumb locale={locale} page={routePage} /><main className="bg-white px-5 py-24 text-center" role={state.error === "error" ? "alert" : "status"}><p>{m[state.error]}</p>{state.error === "error" && <Button className="mt-4" onClick={() => setAttempt((n) => n + 1)}>{m.retry}</Button>}</main></>;
  const job = mapVacancy(state.job, locale);
  const content = job.content?.[locale] ?? job.content?.en;
  const related = state.related?.map((item) => mapVacancy(item, locale));

  if (!content) return <><Breadcrumb locale={locale} page={routePage} /><main className="bg-white px-5 py-24 text-center" role="status"><p>{m.missing}</p></main></>;

  return (
    <><Breadcrumb locale={locale} page={routePage} detailTitle={content.title} /><main className="bg-surface-muted px-5 pb-24 pt-8 sm:px-8 sm:pb-28 sm:pt-12 lg:pb-32">
      <div className="mx-auto max-w-7xl">
        <Link className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-primary transition hover:text-brand-secondary" to={localizedPath(locale, "jobs")}><ArrowLeft aria-hidden="true" className="size-4 rtl:rotate-180" />{page.backToJobs}</Link>
        <section className="mt-6 rounded-3xl bg-brand-primary px-6 py-9 text-white shadow-[0_1.5rem_4rem_var(--brand-primary-shadow-16)] sm:px-10 sm:py-12 lg:px-14"><p className="text-sm font-extrabold uppercase tracking-[0.12em] text-brand-secondary">{content.department}</p><h1 className="mt-4 max-w-4xl font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{content.title}</h1><p className="mt-5 max-w-3xl text-base leading-8 text-white/80 sm:text-lg">{content.summary}</p></section>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-10">
          <article className="rounded-2xl border border-border/80 bg-white p-6 shadow-sm sm:p-9 lg:p-10"><p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-secondary">{page.jobDetails}</p><section className="mt-5 text-base leading-8 text-muted sm:text-lg [&_p]:mb-0"><BlogBody document={content.description} /></section>
          </article>
          <aside className="space-y-6 lg:sticky lg:top-28">
            <section className="rounded-2xl bg-brand-primary p-6 text-white shadow-[0_0.75rem_2rem_var(--brand-primary-shadow-16)]"><h2 className="font-heading text-base font-extrabold">{page.jobDetails}</h2><dl className="mt-5 space-y-4 text-sm"><Info icon={BriefcaseBusiness} label={page.employmentType} value={content.type} /><Info icon={MapPin} label={page.location} value={content.location} /><Info icon={CalendarDays} label={page.deadline} value={content.deadline} /></dl></section>
            {related?.length > 0 && <section className="overflow-hidden rounded-2xl border border-border/80 bg-white shadow-sm"><h2 className="px-5 py-4 font-heading text-base font-extrabold text-ink">{page.related}</h2><div className="divide-y divide-border">{related.map((item) => { const relatedContent = item.content?.[locale] ?? item.content?.en; if (!relatedContent) return null; return <Link className="block px-5 py-4 transition hover:bg-surface-muted" key={item.id} to={localizedPath(locale, `jobs/${item.slug}`)}><span className="block text-xs font-bold text-brand-secondary">{relatedContent.type}</span><span className="mt-1 block text-sm font-extrabold leading-6 text-ink">{relatedContent.title}</span></Link>; })}</div></section>}
            {related === null && <p role="alert">{m.error} <Button onClick={() => setAttempt((n) => n + 1)}>{m.retry}</Button></p>}
          </aside>
        </div>
      </div>
    </main></>
  );
}

function Info({ icon: Icon, label, value }) {
  return <div className="flex gap-3"><Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-secondary" /><div><dt className="text-xs font-bold text-white/60">{label}</dt><dd className="mt-0.5 font-bold leading-6 text-white">{value}</dd></div></div>;
}
