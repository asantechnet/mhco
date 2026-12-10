import { ArrowUpRight, CalendarDays, MapPin, Tag } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ActivityDetailSkeleton } from "../components/activities/ActivityLoading";
import BlogBody from "../components/blog/BlogBody";
import Breadcrumb from "../components/layout/Breadcrumb";
import Button from "../components/ui/Button";
import { activityPageContent, formatActivityDate } from "../content/activitiesContent";
import { getPublicProgram, listPublicPrograms, mapProgram } from "../content/programApi";
import { localizedPath } from "../lib/localizedPath";

const messages = {
  en: { loading: "Loading program", error: "The program could not be loaded.", missing: "This program is unavailable in this language or no longer exists.", retry: "Try again" },
  fa: { loading: "در حال بارگذاری برنامه", error: "بارگذاری برنامه ممکن نشد.", missing: "این برنامه به این زبان موجود نیست یا دیگر وجود ندارد.", retry: "تلاش دوباره" },
  ps: { loading: "پروګرام باریږي", error: "پروګرام بار نه شو.", missing: "دا پروګرام په دې ژبه نشته یا نور شتون نه لري.", retry: "بیا هڅه وکړئ" },
};

export default function ActivityDetailPage({ slug, locale, page: routePage }) {
  const page = activityPageContent[locale] ?? activityPageContent.en;
  const m = messages[locale] ?? messages.en;
  const [state, setState] = useState({ loading: true });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    getPublicProgram(slug, locale).then(async (program) => {
      const related = await listPublicPrograms({ locale, exclude: program.id, per_page: 3 })
        .then((result) => result.data.map((item) => mapProgram(item, locale)))
        .catch(() => null);
      if (active) setState({ program: mapProgram(program, locale), related });
    }).catch((error) => {
      if (active) setState({ error: error.response?.status === 404 ? "missing" : "error" });
    });
    return () => { active = false; };
  }, [attempt, locale, slug]);

  if (state.loading) return <><Breadcrumb locale={locale} page={routePage} /><ActivityDetailSkeleton label={m.loading} /></>;
  if (state.error) return <><Breadcrumb locale={locale} page={routePage} /><main className="bg-white px-5 py-24 text-center" role={state.error === "error" ? "alert" : "status"}><p>{m[state.error]}</p>{state.error === "error" && <Button className="mt-4" onClick={() => setAttempt((current) => current + 1)}>{m.retry}</Button>}</main></>;

  const { program, related } = state;
  const content = program.content?.[locale] ?? program.content?.en;
  if (!content) return <><Breadcrumb locale={locale} page={routePage} /><main className="bg-white px-5 py-24 text-center" role="status"><p>{m.missing}</p></main></>;

  return <>
    <Breadcrumb detailCategory={content.category} detailTitle={content.title} locale={locale} page={routePage} />
    <main className="bg-surface-muted px-5 pb-24 pt-8 sm:px-8 sm:pt-12 md:pb-[5.25rem] lg:pb-22">
      <div className="mx-auto max-w-7xl">
        <section className="overflow-hidden rounded-3xl bg-brand-primary shadow-[0_1.5rem_4rem_var(--brand-primary-shadow-16)]">
          <div className="grid lg:grid-cols-[1.05fr_.95fr]">
            <div className="flex flex-col justify-center px-6 py-9 text-white sm:px-10 sm:py-12 lg:px-14 lg:py-16">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-extrabold tracking-wide text-white/90"><Tag aria-hidden="true" className="size-3.5 text-brand-secondary" />{content.category}</span>
              <h1 className="mt-5 max-w-xl font-heading text-xl font-extrabold leading-tight tracking-tight sm:text-2xl lg:text-3xl">{content.title}</h1>
              <dl className="mt-8 grid gap-3 text-sm text-white/85 sm:grid-cols-2"><div className="flex items-center gap-2"><CalendarDays aria-hidden="true" className="size-4 shrink-0 text-brand-secondary" /><dt className="sr-only">{page.date}</dt><dd>{formatActivityDate(program.date, locale)}</dd></div><div className="flex items-center gap-2"><MapPin aria-hidden="true" className="size-4 shrink-0 text-brand-secondary" /><dt className="sr-only">{page.location}</dt><dd>{content.location}</dd></div></dl>
            </div>
            <div className="relative min-h-64 overflow-hidden bg-brand-primary/30 lg:min-h-full"><img alt="" className="absolute inset-0 size-full object-cover" src={program.image} /><div className="absolute inset-0 bg-gradient-to-t from-brand-primary/25 to-transparent lg:bg-gradient-to-r" /></div>
          </div>
        </section>
        <div className="mt-8 grid items-start gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-10">
          <article className="rounded-2xl border border-border/80 bg-white p-6 shadow-sm sm:p-9 lg:p-10"><section className="text-justify text-body-lg leading-8 text-muted"><BlogBody document={content.description} /></section></article>
          <aside className="space-y-6 lg:sticky lg:top-28">
            {related?.length > 0 && <section className="overflow-hidden rounded-2xl border border-border/80 bg-white shadow-sm"><h2 className="px-5 pb-3 pt-5 font-heading text-base font-extrabold text-ink sm:px-6">{page.related}</h2><div className="divide-y divide-border">{related.map((item) => { const relatedContent = item.content?.[locale] ?? item.content?.en; if (!relatedContent) return null; return <Link className="group flex gap-3 px-5 py-4 transition-colors hover:bg-surface-muted sm:px-6" key={item.id} to={localizedPath(locale, `activities/${item.slug}`)}><img alt="" className="size-16 shrink-0 rounded-md object-cover" src={item.image} /><span className="min-w-0 flex-1"><span className="block text-xs font-semibold text-muted">{relatedContent.category}</span><span className="mt-1 line-clamp-2 text-sm font-extrabold leading-5 text-ink transition-colors group-hover:text-brand-primary">{relatedContent.title}</span></span><ArrowUpRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-secondary opacity-0 transition-opacity group-hover:opacity-100 rtl:rotate-[-90deg]" /></Link>; })}</div></section>}
            {related === null && <p role="alert">{m.error} <Button onClick={() => setAttempt((current) => current + 1)}>{m.retry}</Button></p>}
          </aside>
        </div>
      </div>
    </main>
  </>;
}
